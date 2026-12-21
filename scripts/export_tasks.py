"""Export Swedish practice texts and available recordings for offline use."""
import argparse
import json
import re
import shutil
from html import unescape
from pathlib import Path

from dialogues import dialogues

ROOT = Path(__file__).resolve().parents[1]
YKI_AUDIO = ROOT.parent / 'YKI/yki_audio'
BERATTA = ['b%02d' % n for n in range(1, 36)]
REAGERA = ['r%02d' % n for n in range(1, 100)]
ASIKT = ['a%02d' % n for n in range(1, 39)]


def translations(tasks):
    """Bundle local translations in tasks.js so the reader also works offline."""
    def read(name):
        return json.loads((ROOT / 'scripts' / name).read_text(encoding='utf-8'))

    prompts = read('prompts-en.json')
    replies = read('samtal-en.json')
    for task in tasks:
        key = task['id']
        prompt = prompts[key]
        if len(prompt['questions']) != len(task['questions']) or not all(prompt['questions']):
            raise ValueError(f'Check English prompts for {key}')
        task.update(titleEn=prompt['title'], questionsEn=prompt['questions'])
        for line in task['lines']:
            if 'speaker' in line:
                for reply in [line, *line.get('alternatives', [])]:
                    source = replies[reply['id']]
                    if source['sv'] != reply['text'] or not source['en'].strip():
                        raise ValueError(f"Check English for {reply['id']}")
                    reply['en'] = source['en']
                    if '<span class="xtra">' in reply['marked']:
                        if not source['en'].endswith(' ' + source['extra']):
                            raise ValueError(f"Check extra translation for {reply['id']}")
                        reply['extraEn'] = source['extra']
                if 'instruction' in line:
                    line['instructionEn'] = replies[line['id']]['instruction']
            if not line['en'].strip():
                raise ValueError(f"Missing English for {line['id']}")


def audio_index(tasks, import_audio):
    """Use packaged clips. Older MP3s outside the app may predate a rewrite."""
    clips = {}
    dest = ROOT / 'audio/yki'
    dest.mkdir(exist_ok=True)
    prompts = {}
    for folder in ('beratta', 'reagera'):
        data = json.loads((YKI_AUDIO / (folder + '.json')).read_text(encoding='utf-8'))
        prompts.update({row['f']: row['text'] for row in data['lines'] if row['f'].endswith('_q')})

    def index_clip(folder, clip_id):
        target = dest / (clip_id + '.mp3')
        if clip_id.split('_', 1)[0] in import_audio:
            source = YKI_AUDIO / folder / target.name
            if not source.is_file() or not source.stat().st_size:
                raise FileNotFoundError(f'Missing audio for {clip_id}: {source}')
            if not target.exists() or source.read_bytes() != target.read_bytes():
                shutil.copy2(source, target)
        if target.is_file() and target.stat().st_size:
            clips[clip_id] = [target.relative_to(ROOT).as_posix()]

    tracks = [ROOT / 'audio/fraser'] + sorted(
        d for d in (ROOT / 'audio').glob('fraser-*') if d.name[7:].isdigit()
    )
    for task in tasks:
        key = task['id']
        if key.startswith('s'):
            for line in task['lines']:
                for reply in [line, *line.get('alternatives', [])]:
                    index_clip('samtal', reply['id'])
            continue
        prompt_id = key + '_q'
        index_clip('reagera' if key.startswith('r') else 'beratta', prompt_id)
        if prompt_id in clips:
            task['prompt'] = dict(id=prompt_id, text=prompts[prompt_id])
        for line in task['lines']:
            name = line['id'] + '.mp3'
            sources = [(d / name).relative_to(ROOT).as_posix() for d in tracks
                       if (d / name).is_file() and (d / name).stat().st_size > 0]
            if sources:
                clips[line['id']] = sources
    return clips


def export(import_audio=()):
    source = json.loads((ROOT / 'fraser.json').read_text(encoding='utf-8'))
    by_id = {s['id']: s for s in source['sections']}

    def answer(key):
        section = by_id[key]
        lines = []
        for item in section['items']:
            marked = item['h']
            plain = marked.replace('<s class="sil">', '').replace('</s>', '')
            assert unescape(plain) == item['sv'] and not re.search(r'<[^>]+>', plain), item['id']
            line = dict(id=item['id'], text=item['sv'], marked=marked, en=item['en'])
            if item.get('opt'):
                line['opt'] = True
            lines.append(line)
        return dict(id=key, title=section['sv'].split(' · ', 1)[1],
                    questions=section['q'], lines=lines)

    tasks = [answer(key) for key in BERATTA] + dialogues() + [answer(key) for key in REAGERA + ASIKT]
    unknown = set(import_audio) - {t['id'] for t in tasks}
    if unknown:
        raise ValueError(f'Unknown audio task IDs: {sorted(unknown)}')
    assert len({task['id'] for task in tasks}) == len(tasks)
    assert all(t['lines'] and t['questions'] for t in tasks)
    translations(tasks)
    clips = audio_index(tasks, import_audio)
    (ROOT / 'clips.js').write_text('const CLIPS = ' + json.dumps(clips, indent=2) + ';\n', encoding='utf-8')
    payload = json.dumps(tasks, ensure_ascii=False, indent=2)
    (ROOT / 'tasks.js').write_text('// Generated by scripts/export_tasks.py\nconst TASKS = ' + payload + ';\n', encoding='utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--import-audio', nargs='+', default=[], metavar='ID',
                        help='Copy new YKI prompts or dialogue clips by source ID (e.g. b11 r21 s02).')
    export(parser.parse_args().import_audio)
