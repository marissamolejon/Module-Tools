import sys
import glob

args = sys.argv[1:]

flag = None
if args and args[0] in ('-l', '-w', '-c'):
    flag = args[0]
    patterns = args[1:]
else:
    patterns = args

# Expand globs
files = []
for p in patterns:
    matches = glob.glob(p)
    files.extend(sorted(matches) if matches else [p])

results = []
for filepath in files:
    with open(filepath, 'r') as f:
        content = f.read()
    lines = content.splitlines()
    words = content.split()
    chars = len(content.encode('utf-8'))
    results.append((len(lines), len(words), chars, filepath))

if flag == '-l':
    for l, w, c, path in results:
        print(f"{l:>8} {path}")
    if len(results) > 1:
        print(f"{sum(r[0] for r in results):>8} total")
elif flag == '-w':
    for l, w, c, path in results:
        print(f"{w:>8} {path}")
    if len(results) > 1:
        print(f"{sum(r[1] for r in results):>8} total")
elif flag == '-c':
    for l, w, c, path in results:
        print(f"{c:>8} {path}")