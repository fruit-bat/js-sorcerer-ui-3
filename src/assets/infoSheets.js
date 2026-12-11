// Quick reference sheets, shown from the menu. Every command here has been tried on
// the emulator with the ROMs and disks it ships with.
//
// A sheet: { id, title, icon, intro: [paragraphs], sections: [{ title, rows: [[command, meaning]], note }] }
// Text in `backticks` is shown as something to type.

export default [
  {
    id: 'monitor',
    title: 'Monitor commands',
    icon: 'mdi-console',
    intro: [
      'The Exidy Standard Monitor starts at power on, with the `>` prompt. It only understands capitals, so press SHIFT LOCK (Caps Lock) first.',
      'Only the first two letters of a command count: `DUMP` and `DU` are the same. Numbers are in hex. A tape unit of 1 or 2 means deck 1 or 2; without one, deck 1 is used.',
    ],
    sections: [
      {
        title: 'Memory',
        rows: [
          ['DU start end', 'Show memory in hex'],
          ['EN addr', 'Type bytes in hex into memory from addr; finish with `/`'],
          ['MO start end dest', 'Copy memory from start–end to dest'],
          ['TE start end', 'Test memory (one pass)'],
        ],
      },
      {
        title: 'Running',
        rows: [
          ['GO addr', 'Run the code at addr'],
          ['GO BC00', 'Boot CP/M from the disk in drive A'],
          ['PP', 'Start the ROM pack, such as BASIC'],
        ],
      },
      {
        title: 'Tape',
        rows: [
          ['LO [name] [unit]', 'Load the next file, or the one named'],
          ['LOG [name] [unit]', 'Load, then run it if it has a go address'],
          ['SA name start end [unit]', 'Save memory to tape'],
          ['FI [unit]', 'List the files on a tape; RUN STOP ends the list'],
        ],
        note: 'Example: insert the chomp tape from the shelf, type `LO`, then `GO 100`. The galx tape starts itself with `LOG`.',
      },
      {
        title: 'Settings',
        rows: [
          ['SE T=1', 'Tape speed 300 baud (`SE T=0` for 1200)'],
          ['SE X=addr', 'Go address for the next SA, so LOG runs it'],
          ['SE O=V', 'Output to video; P parallel port, S serial, L printer'],
          ['SE I=K', 'Input from keyboard; P parallel port, S serial'],
          ['SE S=n', 'Slow the display down: larger is slower, 0 full speed'],
          ['PR =c', 'Use c as the prompt'],
        ],
      },
    ],
  },
  {
    id: 'basic',
    title: 'Standard BASIC',
    icon: 'mdi-alpha-b-box-outline',
    intro: [
      'Exidy Standard BASIC 1.0 is a ROM pack. Click it on the media shelf and press reset (or type `PP` in the monitor). It answers `READY`. Type in capitals: press SHIFT LOCK first.',
      'CTRL+C stops a running program. `BYE` goes back to the monitor, and `PP` returns to BASIC.',
    ],
    sections: [
      {
        title: 'Tape',
        rows: [
          ['CLOAD', 'Load the next program on deck 1'],
          ['CLOAD name [unit]', 'Load the program named, from deck 1 or 2'],
          ['CSAVE name [unit]', 'Save the program to deck 1 or 2'],
        ],
        note: 'Names have no quotes: `CSAVE GAME`. To try it, insert the eliza or kadath tape from the shelf, then `CLOAD` and `RUN`. Use the pencil on a deck for a blank tape to save onto.',
      },
      {
        title: 'Disk',
        rows: [],
        note: 'Standard BASIC has no disk commands. For BASIC programs on disk, use EXBASIC under CP/M.',
      },
      {
        title: 'Commands',
        rows: [
          ['RUN', 'Run the program'],
          ['LIST [line]', 'List the program, from a line'],
          ['NEW', 'Clear the program'],
          ['CONT', 'Continue after a STOP or CTRL+C'],
          ['CLEAR [n]', 'Clear variables (and keep n bytes for strings)'],
        ],
      },
      {
        title: 'Statements',
        rows: [
          ['PRINT, INPUT, LET', 'Output, input, assignment'],
          ['IF … THEN, GOTO, ON … GOTO', 'Branching'],
          ['GOSUB, RETURN', 'Subroutines'],
          ['FOR … TO … STEP, NEXT', 'Loops'],
          ['DIM, DATA, READ, RESTORE', 'Arrays and data'],
          ['DEF FN, REM, END, STOP', 'Functions, comments, ending'],
          ['POKE, OUT, WAIT, NULL', 'Memory, ports and output padding'],
        ],
      },
      {
        title: 'Functions',
        rows: [
          ['ABS INT SGN SQR RND', 'Number'],
          ['SIN COS TAN ATN LOG EXP', 'Maths'],
          ['LEN LEFT$ RIGHT$ MID$', 'Strings'],
          ['STR$ VAL ASC CHR$', 'Conversion'],
          ['PEEK INP USR FRE POS', 'Machine'],
          ['TAB( SPC(', 'Spacing in PRINT'],
        ],
      },
    ],
  },
  {
    id: 'exbasic',
    title: 'EXBASIC',
    icon: 'mdi-alpha-e-box-outline',
    intro: [
      'EXBASIC 5.04 is Exidy\'s disk BASIC for CP/M (Microsoft BASIC-80). Boot CP/M (see the CP/M sheet), put the programs or CP/M utils disk in a drive, and type its name with the drive, such as `C:EXBASIC`. It answers `Ok`.',
      'CTRL+C stops a running program. `SYSTEM` goes back to CP/M; `BYE` goes to the monitor.',
    ],
    sections: [
      {
        title: 'Disk',
        rows: [
          ['LOAD "C:NAME"', 'Load a program (.BAS is assumed)'],
          ['LOAD "C:NAME",R', 'Load and run it'],
          ['SAVE "B:NAME"', 'Save the program'],
          ['SAVE "B:NAME",A', 'Save it as text, readable with TYPE'],
          ['FILES "C:*.BAS"', 'List files'],
          ['KILL "B:NAME.BAS"', 'Delete a file'],
          ['NAME "OLD.BAS" AS "NEW.BAS"', 'Rename a file'],
          ['MERGE "NAME"', 'Add a text-saved program to the one in memory'],
        ],
        note: 'The programs disk has BASIC programs to try: `FILES "C:*.BAS"`, then for example `LOAD "C:BRITC",R`.',
      },
      {
        title: 'Tape',
        rows: [],
        note: 'EXBASIC has no tape commands. Programs on tape are for Standard BASIC.',
      },
      {
        title: 'Commands',
        rows: [
          ['RUN, LIST [a-b], NEW, CONT', 'As in Standard BASIC; LIST takes a range'],
          ['AUTO [start,step]', 'Number lines as you type; CTRL+C ends it'],
          ['RENUM, DELETE a-b', 'Renumber, delete lines'],
          ['EDIT line', 'Edit a line'],
          ['TRON, TROFF', 'Trace line numbers as they run'],
        ],
      },
      {
        title: 'More than Standard BASIC',
        rows: [
          ['IF … THEN … ELSE', 'Two-way branches'],
          ['WHILE … WEND', 'Loops'],
          ['PRINT USING', 'Formatted output'],
          ['DEFINT, DEFSNG, DEFDBL, DEFSTR', 'Integer, double precision and string types'],
          ['ON ERROR GOTO, RESUME, ERR, ERL', 'Error handling'],
          ['OPEN, CLOSE, INPUT#, PRINT#, GET, PUT', 'Data files on disk'],
          ['INSTR, STRING$, SPACE$, HEX$, OCT$', 'More string functions'],
          ['CHAIN, COMMON', 'Run another program, passing variables'],
        ],
      },
    ],
  },
  {
    id: 'cpm',
    title: 'CP/M commands',
    icon: 'mdi-floppy',
    intro: [
      'To start CP/M 1.4, click the CP/M boot disk on the media shelf so it goes into drive A, then type `GO BC00` in the monitor. CP/M answers `A>`. Press SHIFT LOCK for capitals.',
      'Drives A to D are the four drives on the right. A file is named `NAME.TYP`, with an optional drive in front: `C:DDT.COM`. `*` and `?` match any name or letter. To get back to the monitor, press reset.',
    ],
    sections: [
      {
        title: 'Built in',
        rows: [
          ['DIR [d:][files]', 'List files'],
          ['TYPE file', 'Show a text file'],
          ['ERA file', 'Delete files'],
          ['REN new=old', 'Rename a file'],
          ['SAVE n file', 'Save n pages (256 bytes each) from 0100'],
          ['C:', 'Change to drive C'],
          ['CTRL+C', 'Restart CP/M: do this after changing a disk'],
        ],
      },
      {
        title: 'Programs',
        rows: [
          ['STAT', 'Free space on each drive (`STAT file` for a file\'s size)'],
          ['PIP d:=file', 'Copy files to drive d: `PIP D:=C:*.BAS`'],
          ['FORMAT', 'Format a disk'],
          ['ED, ASM, LOAD', 'Edit, assemble, and make a .COM file'],
          ['DDT', 'Debugger'],
          ['DUMP, SUBMIT', 'Show a file in hex, run a list of commands'],
          ['EXBASIC', 'Disk BASIC: see the EXBASIC sheet'],
        ],
        note: 'Type a program\'s name to run it, with its drive if it is not on the current one: `B:STAT`. The CP/M utils disk has these tools and games such as CHESS and INVADERS; the programs disk has DDT, STAT, EXBASIC and more games. A new disk from the pencil button is already formatted.',
      },
    ],
  },
];
