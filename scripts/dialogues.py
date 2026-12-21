"""Export all Samtal in page order, keeping the source line IDs."""
import json
import re
from html import escape
from pathlib import Path
from xml.etree import ElementTree as ET


YKI = Path(__file__).resolve().parents[2] / 'YKI'


def _text(node):
    return ''.join(node.itertext()).strip()


def _marked(node):
    """Keep only pronunciation and optional text, dropping all tooltip metadata."""
    parts = [escape(node.text or '')]
    for child in node:
        content = _marked(child)
        if child.tag == 's' and child.get('class') == 'sil':
            content = f'<s class="sil">{content}</s>'
        elif child.tag == 'span' and child.get('class') == 'xtra':
            content = f'<span class="xtra">{content}</span>'
        parts.extend((content, escape(child.tail or '')))
    return ''.join(parts)


def _line(row, source, who):
    line_id = row.find('button').attrib['data-f']
    body = row.find('div')
    text = _text(body)
    if source[line_id]['who'] != who or source[line_id]['text'] != text:
        raise ValueError(f'Samtal HTML and transcript disagree for {line_id}')
    return dict(id=line_id, text=text, marked=_marked(body).strip())


def _turn(bubble, friend, source):
    prompt = bubble.find('div[@class="ins"]')
    if prompt is None:
        return dict(speaker=friend, **_line(bubble, source, 'friend'))

    # The source page places a countdown inside the instruction.
    prompt.remove(prompt.find('span[@class="secs"]'))
    instruction = _text(prompt).removeprefix('(').removesuffix(')')
    replies = bubble.findall('.//div[@class="arow"]')
    if len(replies) != 3:
        raise ValueError(f"Expected three replies for {bubble.get('id')}")
    first, *alternatives = [_line(row, source, 'me') for row in replies]
    return dict(speaker='Du', instruction=escape(instruction),
                alternatives=alternatives, **first)


def dialogues():
    page = (YKI / 'yki_samtal.html').read_text(encoding='utf-8')
    transcript = json.loads((YKI / 'yki_audio/samtal.json').read_text(encoding='utf-8'))
    source = {line['f']: line for line in transcript['lines']}
    tasks = []
    order = re.findall(r'<article class="sit task dlg" id="(s\d+)"', page)
    if len(order) != 49 or len(set(order)) != len(order):
        raise ValueError("Expected 49 dialogues in page order")
    for number, key in enumerate(order, start=1):
        match = re.search(rf'<article class="sit task dlg" id="{key}">.*?</article>', page, re.S)
        if not match:
            raise ValueError(f'Missing Samtal article {key}')
        # The article markup is XML-compatible except for bare hidden attributes.
        root = ET.fromstring(match.group().replace(' hidden>', ' hidden="hidden">'))
        if int(_text(root.find('.//span[@class="sit-n"]'))) != number:
            raise ValueError(f'Check the page numbering for Samtal {number} ({key})')
        friend = _text(root.find('div[@class="who"]/span')).rstrip(':')
        lines = [_turn(bubble, escape(friend), source) for bubble in root.find('div[@class="chat"]')]
        actual = [r['id'] for turn in lines for r in (turn, *turn.get('alternatives', []))]
        expected = [name for name in source if name.startswith(key + '_')]
        if sorted(actual) != sorted(expected):
            raise ValueError(f'Incomplete Samtal transcript for {key}')
        tasks.append(dict(id=key, number=number,
                          title=escape(_text(root.find('h3[@class="task-t"]'))),
                          questions=[escape(_text(root.find('p[@class="sit-t"]')))],
                          lines=lines))
    return tasks
