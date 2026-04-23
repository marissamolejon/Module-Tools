import sys
import glob

args = sys.argv[1:]

flag = None
if args and args[0] in ('-n', '-b'):
    flag = args[0]
    files = args[1:]
else:
    files = args

expanded = []
for f in files:
    matches = glob.glob(f)
    expanded.extend(sorted(matches) if matches else [f])

for filepath in expanded:
    line_number = 1  # reset for each file
    with open(filepath, 'r') as f:
        for line in f:
            if flag == '-n':
                print(f"{line_number:>6}\t{line}", end='')
                line_number += 1
            elif flag == '-b':
                if line.strip() == '':
                    print(line, end='')
                else:
                    print(f"{line_number:>6}\t{line}", end='')
                    line_number += 1
            else:
                print(line, end='')