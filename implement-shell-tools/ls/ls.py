import sys
import os

args = sys.argv[1:]

show_hidden = '-a' in args
args = [a for a in args if a not in ('-1', '-a')]

directory = args[0] if args else '.'

entries = os.listdir(directory)

if not show_hidden:
    entries = [e for e in entries if not e.startswith('.')]

if show_hidden:
    extras = ['.', '..']
    entries = extras + sorted(entries)
else:
    entries = sorted(entries)

for entry in entries:
    print(entry)