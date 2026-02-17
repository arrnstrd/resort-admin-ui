/* ═══════════════════════════════════════════════════════
 V ICKY'S RESORT — ADMIN DASHBOARD                 *
 app.js
 ═══════════════════════════════════════════════════════ */

/* ────────── SAMPLE DATA ────────── */
const BOOKINGS = [
    { id: 1,  guest: 'Maria Santos',   room: 'Deluxe Suite',   guests: 2, checkIn: '2026-01-20', checkOut: '2026-01-22', method: 'GCash', status: 'Confirmed', bookedOn: '2026-01-15' },
{ id: 2,  guest: 'Juan Dela Cruz', room: 'Garden View',    guests: 4, checkIn: '2026-01-21', checkOut: '2026-01-23', method: 'GCash', status: 'Confirmed', bookedOn: '2026-01-13' },
{ id: 3,  guest: 'Anna Reyes',     room: 'Standard Room',  guests: 2, checkIn: '2026-02-19', checkOut: '2026-02-21', method: 'GCash', status: 'Confirmed', bookedOn: '2026-01-30' },
{ id: 4,  guest: 'Carlos Mendoza', room: 'Family Suite',   guests: 5, checkIn: '2026-02-22', checkOut: '2026-02-25', method: 'GCash', status: 'Confirmed', bookedOn: '2026-01-10' },
{ id: 5,  guest: 'Isabel Garcia',  room: 'Poolside Cabin', guests: 3, checkIn: '2026-03-10', checkOut: '2026-03-13', method: 'GCash', status: 'Confirmed', bookedOn: '2026-01-28' },
{ id: 6,  guest: 'Roberto Aquino', room: 'Mountain View',  guests: 2, checkIn: '2026-03-18', checkOut: '2026-03-21', method: 'GCash', status: 'Confirmed', bookedOn: '2026-02-05' },
{ id: 7,  guest: 'Elena Torres',   room: 'Deluxe Suite',   guests: 2, checkIn: '2026-03-25', checkOut: '2026-03-28', method: 'GCash', status: 'Confirmed', bookedOn: '2026-02-10' },
{ id: 8,  guest: 'Miguel Ramos',   room: 'Standard Room',  guests: 3, checkIn: '2026-03-28', checkOut: '2026-03-30', method: 'GCash', status: 'Confirmed', bookedOn: '2026-02-17' },
{ id: 9,  guest: 'Sofia Valdez',   room: 'Garden View',    guests: 2, checkIn: '2026-04-05', checkOut: '2026-04-08', method: 'GCash', status: 'Confirmed', bookedOn: '2026-02-14' },
{ id: 10, guest: 'Daniel Cruz',    room: 'Family Suite',   guests: 6, checkIn: '2026-04-12', checkOut: '2026-04-15', method: 'GCash', status: 'Confirmed', bookedOn: '2026-02-16' },
];

const PAYMENTS = [
    { id: '#1001', guest: 'Maria Santos',   room: 'Deluxe Suite',   amt: 7000,  method: 'GCash', date: 'Jan 18, 2026', status: 'Paid'    },
{ id: '#1002', guest: 'Juan Dela Cruz', room: 'Garden View',    amt: 8400,  method: 'GCash',  date: 'Jan 19, 2026', status: 'Paid'    },
{ id: '#1003', guest: 'Anna Reyes',     room: 'Standard Room',  amt: 5000,  method: 'GCash', date: 'Jan 17, 2026', status: 'Paid' },
{ id: '#1004', guest: 'Carlos Mendoza', room: 'Family Suite',   amt: 16500, method: 'GCash',  date: 'Jan 20, 2026', status: 'Paid'    },
{ id: '#1005', guest: 'Isabel Garcia',  room: 'Poolside Cabin', amt: 11400, method: 'GCash', date: 'Jan 16, 2026', status: 'Paid'    },
{ id: '#1006', guest: 'Roberto Aquino', room: 'Mountain View',  amt: 9600,  method: 'GCash',  date: 'Jan 21, 2026', status: 'Paid'    },
{ id: '#1007', guest: 'Elena Torres',   room: 'Deluxe Suite',   amt: 10500, method: 'GCash', date: 'Jan 23, 2026', status: 'Paid'    },
{ id: '#1008', guest: 'Miguel Ramos',   room: 'Standard Room',  amt: 5000,  method: 'GCash',  date: 'Jan 22, 2026', status: 'Paid' },
{ id: '#1009', guest: 'Sofia Valdez',   room: 'Garden View',    amt: 12600, method: 'GCash', date: 'Jan 25, 2026', status: 'Paid'    },
{ id: '#1010', guest: 'Daniel Cruz',    room: 'Family Suite',   amt: 16500, method: 'GCash',  date: 'Jan 24, 2026', status: 'Paid'    },
];

/* ────────── REVENUE DATA ────────── */
const REV_DATA = {
    2025: {
        0: [
            { id: '#1001', guest: 'Maria Santos',   room: 'Deluxe Suite',   nights: 2, amt: 7000,  method: 'GCash', date: 'Jan 5',  status: 'Paid'    },
            { id: '#1002', guest: 'Juan Dela Cruz', room: 'Garden View',    nights: 2, amt: 8400,  method: 'GCash',  date: 'Jan 8',  status: 'Paid'    },
            { id: '#1003', guest: 'Anna Reyes',     room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash', date: 'Jan 10', status: 'Paid' },
            { id: '#1004', guest: 'Carlos Mendoza', room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash',  date: 'Jan 14', status: 'Paid'    },
            { id: '#1005', guest: 'Isabel Garcia',  room: 'Poolside Cabin', nights: 3, amt: 11400, method: 'GCash', date: 'Jan 16', status: 'Paid'    },
            { id: '#1006', guest: 'Roberto Aquino', room: 'Mountain View',  nights: 3, amt: 9600,  method: 'GCash',  date: 'Jan 20', status: 'Paid'    },
            { id: '#1007', guest: 'Elena Torres',   room: 'Deluxe Suite',   nights: 3, amt: 10500, method: 'GCash', date: 'Jan 23', status: 'Paid'    },
            { id: '#1008', guest: 'Miguel Ramos',   room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash',  date: 'Jan 25', status: 'Paid' },
            { id: '#1009', guest: 'Sofia Valdez',   room: 'Garden View',    nights: 3, amt: 12600, method: 'GCash', date: 'Jan 27', status: 'Paid'    },
            { id: '#1010', guest: 'Daniel Cruz',    room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash',  date: 'Jan 29', status: 'Paid'    },
        ],
        1: [
            { id: '#1011', guest: 'Liza Gomez',     room: 'Deluxe Suite',   nights: 2, amt: 7000,  method: 'GCash', date: 'Feb 2',  status: 'Paid'    },
            { id: '#1012', guest: 'Mark Reyes',     room: 'Standard Room',  nights: 3, amt: 7500,  method: 'GCash',  date: 'Feb 5',  status: 'Paid'    },
            { id: '#1013', guest: 'Cathy Lim',      room: 'Garden View',    nights: 2, amt: 8400,  method: 'GCash', date: 'Feb 9',  status: 'Paid'    },
            { id: '#1014', guest: 'Tony Cruz',      room: 'Family Suite',   nights: 4, amt: 22000, method: 'GCash',  date: 'Feb 14', status: 'Paid'    },
            { id: '#1015', guest: 'Bea Santos',     room: 'Poolside Cabin', nights: 2, amt: 7600,  method: 'GCash', date: 'Feb 18', status: 'Paid' },
            { id: '#1016', guest: 'Noel Garcia',    room: 'Mountain View',  nights: 2, amt: 6400,  method: 'GCash',  date: 'Feb 22', status: 'Paid'    },
            { id: '#1017', guest: 'Rose Dela Cruz', room: 'Deluxe Suite',   nights: 3, amt: 10500, method: 'GCash', date: 'Feb 25', status: 'Paid'    },
        ],
        2: [
            { id: '#1018', guest: 'Carlo Tan',       room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash',  date: 'Mar 3',  status: 'Paid'    },
            { id: '#1019', guest: 'Diana Ramos',     room: 'Garden View',    nights: 2, amt: 8400,  method: 'GCash', date: 'Mar 7',  status: 'Paid'    },
            { id: '#1020', guest: 'Peter Navarro',   room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash',  date: 'Mar 11', status: 'Paid'    },
            { id: '#1021', guest: 'Lucy Aquino',     room: 'Deluxe Suite',   nights: 4, amt: 14000, method: 'GCash', date: 'Mar 15', status: 'Paid'    },
            { id: '#1022', guest: 'Nico Villanueva', room: 'Poolside Cabin', nights: 3, amt: 11400, method: 'GCash', date: 'Mar 18', status: 'Paid' },
            { id: '#1023', guest: 'Mia Torres',      room: 'Mountain View',  nights: 3, amt: 9600,  method: 'GCash',  date: 'Mar 22', status: 'Paid'    },
            { id: '#1024', guest: 'Alan Mendoza',    room: 'Family Suite',   nights: 2, amt: 11000, method: 'GCash',  date: 'Mar 28', status: 'Paid'    },
        ],
        3: [
            { id: '#1025', guest: 'Tina Bautista',  room: 'Garden View',    nights: 3, amt: 12600, method: 'GCash', date: 'Apr 2',  status: 'Paid'    },
            { id: '#1026', guest: 'Rex Santos',     room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash',  date: 'Apr 6',  status: 'Paid'    },
            { id: '#1027', guest: 'Gina Reyes',     room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash', date: 'Apr 10', status: 'Paid'    },
            { id: '#1028', guest: 'Edd Flores',     room: 'Deluxe Suite',   nights: 3, amt: 10500, method: 'GCash',  date: 'Apr 13', status: 'Paid'    },
            { id: '#1029', guest: 'Vina Cruz',      room: 'Poolside Cabin', nights: 2, amt: 7600,  method: 'GCash', date: 'Apr 18', status: 'Paid' },
            { id: '#1030', guest: 'Ben Lim',        room: 'Mountain View',  nights: 3, amt: 9600,  method: 'GCash',  date: 'Apr 22', status: 'Paid'    },
            { id: '#1031', guest: 'Luz Garcia',     room: 'Family Suite',   nights: 4, amt: 22000, method: 'GCash', date: 'Apr 27', status: 'Paid'    },
        ],
        4: [
            { id: '#1032', guest: 'Sam Ocampo',    room: 'Deluxe Suite',   nights: 3, amt: 10500, method: 'GCash', date: 'May 3',  status: 'Paid'    },
            { id: '#1033', guest: 'Pat Reyes',     room: 'Garden View',    nights: 3, amt: 12600, method: 'GCash',  date: 'May 7',  status: 'Paid'    },
            { id: '#1034', guest: 'Kim Santos',    room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash', date: 'May 10', status: 'Paid'    },
            { id: '#1035', guest: 'Leo Dela Cruz', room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash',  date: 'May 14', status: 'Paid'    },
            { id: '#1036', guest: 'Mae Torres',    room: 'Poolside Cabin', nights: 3, amt: 11400, method: 'GCash', date: 'May 18', status: 'Paid'    },
            { id: '#1037', guest: 'Jun Aquino',    room: 'Mountain View',  nights: 2, amt: 6400,  method: 'GCash',  date: 'May 22', status: 'Paid' },
            { id: '#1038', guest: 'Ana Cruz',      room: 'Deluxe Suite',   nights: 4, amt: 14000, method: 'GCash', date: 'May 26', status: 'Paid'    },
            { id: '#1039', guest: 'Ray Gomez',     room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash',  date: 'May 29', status: 'Paid'    },
        ],
        5: [
            { id: '#1040', guest: 'Joy Bautista', room: 'Garden View',    nights: 4, amt: 16800, method: 'GCash', date: 'Jun 3',  status: 'Paid'    },
            { id: '#1041', guest: 'Eric Santos',  room: 'Deluxe Suite',   nights: 3, amt: 10500, method: 'GCash',  date: 'Jun 6',  status: 'Paid'    },
            { id: '#1042', guest: 'Clara Ramos',  room: 'Standard Room',  nights: 3, amt: 7500,  method: 'GCash', date: 'Jun 10', status: 'Paid'    },
            { id: '#1043', guest: 'Fred Navarro', room: 'Family Suite',   nights: 4, amt: 22000, method: 'GCash',  date: 'Jun 14', status: 'Paid'    },
            { id: '#1044', guest: 'May Reyes',    room: 'Poolside Cabin', nights: 3, amt: 11400, method: 'GCash', date: 'Jun 18', status: 'Paid'    },
            { id: '#1045', guest: 'Don Mendoza',  room: 'Mountain View',  nights: 4, amt: 12800, method: 'GCash',  date: 'Jun 22', status: 'Paid' },
            { id: '#1046', guest: 'Ida Torres',   room: 'Deluxe Suite',   nights: 3, amt: 10500, method: 'GCash', date: 'Jun 26', status: 'Paid'    },
        ],
        6: [
            { id: '#1047', guest: 'Hugo Garcia',    room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash',  date: 'Jul 4',  status: 'Paid'    },
            { id: '#1048', guest: 'Iris Santos',    room: 'Garden View',    nights: 3, amt: 12600, method: 'GCash', date: 'Jul 8',  status: 'Paid'    },
            { id: '#1049', guest: 'Jake Lim',       room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash',  date: 'Jul 12', status: 'Paid' },
            { id: '#1050', guest: 'Kaye Cruz',      room: 'Deluxe Suite',   nights: 4, amt: 14000, method: 'GCash', date: 'Jul 16', status: 'Paid'    },
            { id: '#1051', guest: 'Lars Dela Cruz', room: 'Poolside Cabin', nights: 3, amt: 11400, method: 'GCash',  date: 'Jul 20', status: 'Paid'    },
            { id: '#1052', guest: 'Mona Aquino',    room: 'Mountain View',  nights: 3, amt: 9600,  method: 'GCash', date: 'Jul 24', status: 'Paid'    },
            { id: '#1053', guest: 'Nat Villanueva', room: 'Family Suite',   nights: 4, amt: 22000, method: 'GCash',  date: 'Jul 28', status: 'Paid'    },
        ],
        7: [
            { id: '#1054', guest: 'Owen Bautista', room: 'Deluxe Suite',   nights: 3, amt: 10500, method: 'GCash', date: 'Aug 3',  status: 'Paid'    },
            { id: '#1055', guest: 'Pia Flores',    room: 'Garden View',    nights: 2, amt: 8400,  method: 'GCash',  date: 'Aug 7',  status: 'Paid'    },
            { id: '#1056', guest: 'Quinn Santos',  room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash', date: 'Aug 12', status: 'Paid'    },
            { id: '#1057', guest: 'Rita Reyes',    room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash',  date: 'Aug 16', status: 'Paid' },
            { id: '#1058', guest: 'Sol Mendoza',   room: 'Poolside Cabin', nights: 3, amt: 11400, method: 'GCash', date: 'Aug 20', status: 'Paid'    },
            { id: '#1059', guest: 'Ted Gomez',     room: 'Mountain View',  nights: 2, amt: 6400,  method: 'GCash',  date: 'Aug 24', status: 'Paid'    },
        ],
        8: [
            { id: '#1060', guest: 'Uma Torres',  room: 'Deluxe Suite',   nights: 2, amt: 7000,  method: 'GCash', date: 'Sep 2',  status: 'Paid'    },
            { id: '#1061', guest: 'Vic Ocampo',  room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash',  date: 'Sep 6',  status: 'Paid'    },
            { id: '#1062', guest: 'Wena Cruz',   room: 'Garden View',    nights: 3, amt: 12600, method: 'GCash', date: 'Sep 10', status: 'Paid' },
            { id: '#1063', guest: 'Xian Navarro',room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash',  date: 'Sep 15', status: 'Paid'    },
            { id: '#1064', guest: 'Ysa Garcia',  room: 'Poolside Cabin', nights: 2, amt: 7600,  method: 'GCash', date: 'Sep 20', status: 'Paid'    },
            { id: '#1065', guest: 'Zen Santos',  room: 'Mountain View',  nights: 3, amt: 9600,  method: 'GCash',  date: 'Sep 25', status: 'Paid'    },
        ],
        9: [
            { id: '#1066', guest: 'Ara Reyes',      room: 'Family Suite',   nights: 4, amt: 22000, method: 'GCash', date: 'Oct 3',  status: 'Paid'    },
            { id: '#1067', guest: 'Bong Lim',       room: 'Deluxe Suite',   nights: 3, amt: 10500, method: 'GCash',  date: 'Oct 7',  status: 'Paid'    },
            { id: '#1068', guest: 'Cory Dela Cruz', room: 'Garden View',    nights: 3, amt: 12600, method: 'GCash', date: 'Oct 11', status: 'Paid'    },
            { id: '#1069', guest: 'Dado Torres',    room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash',  date: 'Oct 15', status: 'Paid' },
            { id: '#1070', guest: 'Ella Aquino',    room: 'Poolside Cabin', nights: 3, amt: 11400, method: 'GCash', date: 'Oct 19', status: 'Paid'    },
            { id: '#1071', guest: 'Fely Mendoza',   room: 'Mountain View',  nights: 3, amt: 9600,  method: 'GCash',  date: 'Oct 23', status: 'Paid'    },
            { id: '#1072', guest: 'Greg Bautista',  room: 'Deluxe Suite',   nights: 4, amt: 14000, method: 'GCash', date: 'Oct 28', status: 'Paid'    },
        ],
        10: [
            { id: '#1073', guest: 'Hera Cruz',       room: 'Family Suite',   nights: 4, amt: 22000, method: 'GCash',  date: 'Nov 2',  status: 'Paid'    },
            { id: '#1074', guest: 'Ivan Santos',     room: 'Garden View',    nights: 3, amt: 12600, method: 'GCash', date: 'Nov 6',  status: 'Paid'    },
            { id: '#1075', guest: 'Jing Reyes',      room: 'Standard Room',  nights: 3, amt: 7500,  method: 'GCash',  date: 'Nov 10', status: 'Paid'    },
            { id: '#1076', guest: 'Karl Flores',     room: 'Deluxe Suite',   nights: 4, amt: 14000, method: 'GCash', date: 'Nov 14', status: 'Paid'    },
            { id: '#1077', guest: 'Ling Garcia',     room: 'Poolside Cabin', nights: 3, amt: 11400, method: 'GCash',  date: 'Nov 18', status: 'Paid' },
            { id: '#1078', guest: 'Mark Villanueva', room: 'Mountain View',  nights: 3, amt: 9600,  method: 'GCash', date: 'Nov 22', status: 'Paid'    },
            { id: '#1079', guest: 'Nina Ocampo',     room: 'Family Suite',   nights: 4, amt: 22000, method: 'GCash',  date: 'Nov 26', status: 'Paid'    },
        ],
        11: [
            { id: '#1080', guest: 'Oscar Navarro', room: 'Family Suite',   nights: 5, amt: 27500, method: 'GCash', date: 'Dec 3',  status: 'Paid'    },
            { id: '#1081', guest: 'Pia Cruz',      room: 'Deluxe Suite',   nights: 4, amt: 14000, method: 'GCash',  date: 'Dec 6',  status: 'Paid'    },
            { id: '#1082', guest: 'Romy Santos',   room: 'Garden View',    nights: 4, amt: 16800, method: 'GCash', date: 'Dec 10', status: 'Paid'    },
            { id: '#1083', guest: 'Sara Reyes',    room: 'Family Suite',   nights: 5, amt: 27500, method: 'GCash',  date: 'Dec 14', status: 'Paid'    },
            { id: '#1084', guest: 'Toto Mendoza',  room: 'Standard Room',  nights: 3, amt: 7500,  method: 'GCash', date: 'Dec 17', status: 'Paid'    },
            { id: '#1085', guest: 'Uma Torres',    room: 'Poolside Cabin', nights: 4, amt: 15200, method: 'GCash',  date: 'Dec 20', status: 'Paid'    },
            { id: '#1086', guest: 'Vera Gomez',    room: 'Mountain View',  nights: 4, amt: 12800, method: 'GCash', date: 'Dec 23', status: 'Paid' },
            { id: '#1087', guest: 'Walt Aquino',   room: 'Deluxe Suite',   nights: 4, amt: 14000, method: 'GCash',  date: 'Dec 27', status: 'Paid'    },
        ],
    },
    2024: {
        0: [
            { id: '#0001', guest: 'Amy Cruz',     room: 'Deluxe Suite',   nights: 2, amt: 6000,  method: 'GCash', date: 'Jan 4',  status: 'Paid'    },
            { id: '#0002', guest: 'Ben Torres',   room: 'Garden View',    nights: 2, amt: 7200,  method: 'GCash',  date: 'Jan 9',  status: 'Paid'    },
            { id: '#0003', guest: 'Cara Santos',  room: 'Standard Room',  nights: 2, amt: 4500,  method: 'GCash', date: 'Jan 15', status: 'Paid'    },
            { id: '#0004', guest: 'Dan Reyes',    room: 'Family Suite',   nights: 3, amt: 14500, method: 'GCash',  date: 'Jan 20', status: 'Paid'    },
            { id: '#0005', guest: 'Ella Mendoza', room: 'Poolside Cabin', nights: 2, amt: 6800,  method: 'GCash', date: 'Jan 26', status: 'Paid' },
        ],
        1: [
            { id: '#0006', guest: 'Felix Garcia', room: 'Mountain View',  nights: 2, amt: 5800,  method: 'GCash', date: 'Feb 3',  status: 'Paid' },
            { id: '#0007', guest: 'Gina Lim',     room: 'Deluxe Suite',   nights: 3, amt: 9000,  method: 'GCash',  date: 'Feb 8',  status: 'Paid' },
            { id: '#0008', guest: 'Hans Cruz',    room: 'Garden View',    nights: 2, amt: 7200,  method: 'GCash', date: 'Feb 14', status: 'Paid' },
            { id: '#0009', guest: 'Ina Santos',   room: 'Family Suite',   nights: 3, amt: 14500, method: 'GCash',  date: 'Feb 20', status: 'Paid' },
            { id: '#0010', guest: 'Jose Reyes',   room: 'Standard Room',  nights: 2, amt: 4500,  method: 'GCash', date: 'Feb 25', status: 'Paid' },
        ],
        2: [
            { id: '#0011', guest: 'Kris Aquino',  room: 'Poolside Cabin', nights: 3, amt: 10200, method: 'GCash',  date: 'Mar 5',  status: 'Paid'    },
            { id: '#0012', guest: 'Lily Torres',  room: 'Mountain View',  nights: 2, amt: 5800,  method: 'GCash', date: 'Mar 10', status: 'Paid'    },
            { id: '#0013', guest: 'Mike Garcia',  room: 'Deluxe Suite',   nights: 3, amt: 9000,  method: 'GCash',  date: 'Mar 15', status: 'Paid'    },
            { id: '#0014', guest: 'Nena Santos',  room: 'Garden View',    nights: 2, amt: 7200,  method: 'GCash', date: 'Mar 21', status: 'Paid' },
            { id: '#0015', guest: 'Otto Reyes',   room: 'Family Suite',   nights: 4, amt: 19000, method: 'GCash',  date: 'Mar 27', status: 'Paid'    },
        ],
        3: [
            { id: '#0016', guest: 'Paz Cruz',    room: 'Standard Room',  nights: 2, amt: 4500,  method: 'GCash', date: 'Apr 4',  status: 'Paid'    },
            { id: '#0017', guest: 'Ron Mendoza', room: 'Deluxe Suite',   nights: 3, amt: 9000,  method: 'GCash',  date: 'Apr 9',  status: 'Paid'    },
            { id: '#0018', guest: 'Sue Lim',     room: 'Garden View',    nights: 3, amt: 10800, method: 'GCash', date: 'Apr 14', status: 'Paid'    },
            { id: '#0019', guest: 'Tom Navarro', room: 'Family Suite',   nights: 3, amt: 14500, method: 'GCash',  date: 'Apr 20', status: 'Paid'    },
            { id: '#0020', guest: 'Una Torres',  room: 'Poolside Cabin', nights: 2, amt: 6800,  method: 'GCash', date: 'Apr 26', status: 'Paid' },
        ],
        4: [
            { id: '#0021', guest: 'Val Aquino',  room: 'Mountain View',  nights: 3, amt: 8700,  method: 'GCash',  date: 'May 3',  status: 'Paid' },
            { id: '#0022', guest: 'Weng Garcia', room: 'Deluxe Suite',   nights: 3, amt: 9000,  method: 'GCash', date: 'May 8',  status: 'Paid' },
            { id: '#0023', guest: 'Xena Santos', room: 'Standard Room',  nights: 2, amt: 4500,  method: 'GCash',  date: 'May 14', status: 'Paid' },
            { id: '#0024', guest: 'Yoly Reyes',  room: 'Garden View',    nights: 3, amt: 10800, method: 'GCash', date: 'May 20', status: 'Paid' },
            { id: '#0025', guest: 'Zeus Cruz',   room: 'Family Suite',   nights: 4, amt: 19000, method: 'GCash',  date: 'May 27', status: 'Paid' },
        ],
        5: [
            { id: '#0026', guest: 'Amy Mendoza', room: 'Poolside Cabin', nights: 3, amt: 10200, method: 'GCash', date: 'Jun 3',  status: 'Paid'    },
            { id: '#0027', guest: 'Ben Lim',     room: 'Mountain View',  nights: 3, amt: 8700,  method: 'GCash',  date: 'Jun 8',  status: 'Paid'    },
            { id: '#0028', guest: 'Cara Torres', room: 'Deluxe Suite',   nights: 4, amt: 12000, method: 'GCash', date: 'Jun 13', status: 'Paid'    },
            { id: '#0029', guest: 'Dan Garcia',  room: 'Standard Room',  nights: 2, amt: 4500,  method: 'GCash',  date: 'Jun 19', status: 'Paid' },
            { id: '#0030', guest: 'Ella Navarro',room: 'Family Suite',   nights: 4, amt: 19000, method: 'GCash', date: 'Jun 25', status: 'Paid'    },
        ],
        6: [
            { id: '#0031', guest: 'Felix Santos', room: 'Garden View',    nights: 3, amt: 10800, method: 'GCash',  date: 'Jul 4',  status: 'Paid'    },
            { id: '#0032', guest: 'Gina Reyes',   room: 'Deluxe Suite',   nights: 3, amt: 9000,  method: 'GCash', date: 'Jul 9',  status: 'Paid'    },
            { id: '#0033', guest: 'Hans Aquino',  room: 'Standard Room',  nights: 2, amt: 4500,  method: 'GCash',  date: 'Jul 14', status: 'Paid'    },
            { id: '#0034', guest: 'Ina Cruz',     room: 'Poolside Cabin', nights: 3, amt: 10200, method: 'GCash', date: 'Jul 19', status: 'Paid'    },
            { id: '#0035', guest: 'Jose Mendoza', room: 'Mountain View',  nights: 3, amt: 8700,  method: 'GCash',  date: 'Jul 24', status: 'Paid' },
        ],
        7: [
            { id: '#0036', guest: 'Kris Lim',    room: 'Family Suite',   nights: 3, amt: 14500, method: 'GCash', date: 'Aug 5',  status: 'Paid'    },
            { id: '#0037', guest: 'Lily Torres', room: 'Garden View',    nights: 2, amt: 7200,  method: 'GCash',  date: 'Aug 11', status: 'Paid'    },
            { id: '#0038', guest: 'Mike Garcia', room: 'Deluxe Suite',   nights: 3, amt: 9000,  method: 'GCash', date: 'Aug 17', status: 'Paid'    },
            { id: '#0039', guest: 'Nena Santos', room: 'Standard Room',  nights: 2, amt: 4500,  method: 'GCash',  date: 'Aug 23', status: 'Paid' },
        ],
        8: [
            { id: '#0040', guest: 'Otto Reyes',  room: 'Poolside Cabin', nights: 2, amt: 6800,  method: 'GCash', date: 'Sep 4',  status: 'Paid'    },
            { id: '#0041', guest: 'Paz Cruz',    room: 'Mountain View',  nights: 2, amt: 5800,  method: 'GCash',  date: 'Sep 10', status: 'Paid'    },
            { id: '#0042', guest: 'Ron Mendoza', room: 'Family Suite',   nights: 3, amt: 14500, method: 'GCash', date: 'Sep 16', status: 'Paid'    },
            { id: '#0043', guest: 'Sue Lim',     room: 'Garden View',    nights: 2, amt: 7200,  method: 'GCash',  date: 'Sep 22', status: 'Paid'    },
            { id: '#0044', guest: 'Tom Navarro', room: 'Deluxe Suite',   nights: 3, amt: 9000,  method: 'GCash', date: 'Sep 28', status: 'Paid' },
        ],
        9: [
            { id: '#0045', guest: 'Una Torres',  room: 'Standard Room',  nights: 2, amt: 4500,  method: 'GCash', date: 'Oct 5',  status: 'Paid' },
            { id: '#0046', guest: 'Val Aquino',  room: 'Family Suite',   nights: 4, amt: 19000, method: 'GCash',  date: 'Oct 10', status: 'Paid' },
            { id: '#0047', guest: 'Weng Garcia', room: 'Poolside Cabin', nights: 3, amt: 10200, method: 'GCash', date: 'Oct 16', status: 'Paid' },
            { id: '#0048', guest: 'Xena Santos', room: 'Mountain View',  nights: 2, amt: 5800,  method: 'GCash',  date: 'Oct 22', status: 'Paid' },
            { id: '#0049', guest: 'Yoly Reyes',  room: 'Garden View',    nights: 3, amt: 10800, method: 'GCash', date: 'Oct 28', status: 'Paid' },
        ],
        10: [
            { id: '#0050', guest: 'Zeus Cruz',    room: 'Deluxe Suite',   nights: 3, amt: 9000,  method: 'GCash',  date: 'Nov 4',  status: 'Paid'    },
            { id: '#0051', guest: 'Amy Mendoza',  room: 'Standard Room',  nights: 2, amt: 4500,  method: 'GCash', date: 'Nov 10', status: 'Paid'    },
            { id: '#0052', guest: 'Ben Lim',      room: 'Family Suite',   nights: 4, amt: 19000, method: 'GCash',  date: 'Nov 16', status: 'Paid'    },
            { id: '#0053', guest: 'Cara Torres',  room: 'Garden View',    nights: 3, amt: 10800, method: 'GCash', date: 'Nov 22', status: 'Paid'    },
            { id: '#0054', guest: 'Dan Garcia',   room: 'Poolside Cabin', nights: 3, amt: 10200, method: 'GCash',  date: 'Nov 28', status: 'Paid' },
        ],
        11: [
            { id: '#0055', guest: 'Ella Navarro', room: 'Family Suite',   nights: 5, amt: 24000, method: 'GCash', date: 'Dec 4',  status: 'Paid'    },
            { id: '#0056', guest: 'Felix Santos', room: 'Deluxe Suite',   nights: 4, amt: 12000, method: 'GCash',  date: 'Dec 8',  status: 'Paid'    },
            { id: '#0057', guest: 'Gina Reyes',   room: 'Garden View',    nights: 3, amt: 10800, method: 'GCash', date: 'Dec 13', status: 'Paid'    },
            { id: '#0058', guest: 'Hans Aquino',  room: 'Standard Room',  nights: 2, amt: 4500,  method: 'GCash',  date: 'Dec 18', status: 'Paid'    },
            { id: '#0059', guest: 'Ina Cruz',     room: 'Mountain View',  nights: 3, amt: 8700,  method: 'GCash', date: 'Dec 22', status: 'Paid'    },
            { id: '#0060', guest: 'Jose Mendoza', room: 'Poolside Cabin', nights: 3, amt: 10200, method: 'GCash',  date: 'Dec 27', status: 'Paid' },
        ],
    },
    2026: {
        0: [
            { id: '#2001', guest: 'Maria Santos',   room: 'Deluxe Suite',   nights: 2, amt: 7000,  method: 'GCash', date: 'Jan 18', status: 'Paid'    },
            { id: '#2002', guest: 'Juan Dela Cruz', room: 'Garden View',    nights: 2, amt: 8400,  method: 'GCash',  date: 'Jan 19', status: 'Paid'    },
            { id: '#2003', guest: 'Anna Reyes',     room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash', date: 'Jan 17', status: 'Paid' },
            { id: '#2004', guest: 'Carlos Mendoza', room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash',  date: 'Jan 20', status: 'Paid'    },
            { id: '#2005', guest: 'Isabel Garcia',  room: 'Poolside Cabin', nights: 3, amt: 11400, method: 'GCash', date: 'Jan 16', status: 'Paid'    },
            { id: '#2006', guest: 'Roberto Aquino', room: 'Mountain View',  nights: 3, amt: 9600,  method: 'GCash',  date: 'Jan 21', status: 'Paid'    },
            { id: '#2007', guest: 'Elena Torres',   room: 'Deluxe Suite',   nights: 3, amt: 10500, method: 'GCash', date: 'Jan 23', status: 'Paid'    },
            { id: '#2008', guest: 'Miguel Ramos',   room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash',  date: 'Jan 22', status: 'Paid' },
            { id: '#2009', guest: 'Sofia Valdez',   room: 'Garden View',    nights: 3, amt: 12600, method: 'GCash', date: 'Jan 25', status: 'Paid'    },
            { id: '#2010', guest: 'Daniel Cruz',    room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash',  date: 'Jan 24', status: 'Paid'    },
        ],
        1: [
            { id: '#2011', guest: 'Maria Santos',   room: 'Garden View',    nights: 2, amt: 8400,  method: 'GCash', date: 'Feb 3',  status: 'Paid'    },
            { id: '#2012', guest: 'Juan Dela Cruz', room: 'Deluxe Suite',   nights: 3, amt: 10500, method: 'GCash',  date: 'Feb 7',  status: 'Paid'    },
            { id: '#2013', guest: 'Carlos Mendoza', room: 'Standard Room',  nights: 2, amt: 5000,  method: 'GCash', date: 'Feb 12', status: 'Paid'    },
            { id: '#2014', guest: 'Elena Torres',   room: 'Family Suite',   nights: 3, amt: 16500, method: 'GCash',  date: 'Feb 15', status: 'Paid'    },
            { id: '#2015', guest: 'Sofia Valdez',   room: 'Mountain View',  nights: 2, amt: 6400,  method: 'GCash', date: 'Feb 17', status: 'Paid'    },
        ],
    },
};

/* ────────── CONSTANTS ────────── */
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

/* ────────── HELPERS ────────── */
const fmt    = n => '₱' + n.toLocaleString();
const sc     = s => s.toLowerCase();
const mtTag  = () => '<span class="tag tag-g">GCash</span>';

/* ────────── REVENUE STATE ────────── */
let revMode   = 'monthly';
let revSearch = '';

function getRevYear()  { return parseInt(document.getElementById('rev-year').value); }
function getRevMonth() { return parseInt(document.getElementById('rev-month').value); }
function getMonthRows(yr, mo) { return (REV_DATA[yr] || {})[mo] || []; }

/* ────────── REVENUE: SUMMARY CARDS ────────── */
function renderSummary(rows) {
    const total = rows.reduce((s, r) => s + r.amt, 0);
    const count = rows.length;
    const downpayments = count * 500; // ₱500 per booking downpayment
    const gcashTotal = rows.filter(r => r.method === 'GCash').reduce((s, r) => s + r.amt, 0);
    document.getElementById('rev-summary-cards').innerHTML = `
    <div class="rscard cg">
    <div class="rscard-top"><div class="rscard-ico cg"><svg viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div></div>
    <div class="rsc-lbl">Total Revenue</div>
    <div class="rsc-val">${fmt(total)}</div>
    <div class="rsc-note">${count} booking${count !== 1 ? 's' : ''} recorded</div>
    </div>
    <div class="rscard cg">
    <div class="rscard-top"><div class="rscard-ico cg"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div></div>
    <div class="rsc-lbl">Collected via GCash</div>
    <div class="rsc-val">${fmt(gcashTotal)}</div>
    <div class="rsc-note">${count} paid transaction${count !== 1 ? 's' : ''}</div>
    </div>
    <div class="rscard ca">
    <div class="rscard-top"><div class="rscard-ico ca"><svg viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div></div>
    <div class="rsc-lbl">Downpayments</div>
    <div class="rsc-val">${fmt(downpayments)}</div>
    <div class="rsc-note">₱500 × ${count} booking${count !== 1 ? 's' : ''}</div>
    </div>
    <div class="rscard cb">
    <div class="rscard-top"><div class="rscard-ico cb"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></div></div>
    <div class="rsc-lbl">No. of Bookings</div>
    <div class="rsc-val">${count}</div>
    <div class="rsc-note">transactions this period</div>
    </div>`;
}

/* ────────── REVENUE: MONTHLY TABLE ────────── */
function renderMonthlyTable(yr, mo) {
    let rows = getMonthRows(yr, mo);
    const mname = MONTHS[mo];

    document.getElementById('rev-monthly-heading').textContent = `${mname} ${yr}`;
    document.getElementById('rev-monthly-count').textContent = `${rows.length} transaction${rows.length !== 1 ? 's' : ''}`;

    // Apply inline search
    if (revSearch.trim()) {
        const q = revSearch.toLowerCase();
        rows = rows.filter(r =>
        r.guest.toLowerCase().includes(q) ||
        r.room.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q)
        );
    }

    const tbody = document.getElementById('rev-monthly-tbody');

    if (!rows.length) {
        tbody.innerHTML = `
        <tr><td colspan="8">
        <div class="rev-empty">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <h3>${revSearch ? 'No results found' : 'No Records for This Month'}</h3>
        <p>${revSearch ? 'Try a different search term.' : `No bookings were recorded for ${mname} ${yr}.`}</p>
        </div>
        </td></tr>`;
        renderSummary(getMonthRows(yr, mo));
        return;
    }

    const total = rows.reduce((s, r) => s + r.amt, 0);
    tbody.innerHTML = rows.map(r => `
    <tr>
    <td class="tdm">${r.id}</td>
    <td class="tdn">${r.guest}</td>
    <td>${r.room}</td>
    <td style="text-align:center;">${r.nights}</td>
    <td class="tdm">${fmt(r.amt)}</td>
    <td>${mtTag(r.method)}</td>
    <td>${r.date}</td>
    <td>${'<span class="badge-paid">✓ Paid</span>'}</td>
    </tr>`).join('')
    + `<tr class="tr-total">
    <td colspan="4" style="text-align:right;padding-right:15px;font-size:11px;letter-spacing:.07em;text-transform:uppercase;color:var(--t3);">Total Revenue This Month</td>
    <td class="tdm">${fmt(total)}</td>
    <td colspan="3"></td>
    </tr>`;

    renderSummary(getMonthRows(yr, mo));
}

/* ────────── REVENUE: YEARLY TABLE ────────── */
function renderYearlyTable(yr) {
    document.getElementById('rev-yearly-heading').textContent = `Full Year ${yr}`;

    let grandTotal = 0, grandGCash = 0, grandCount = 0;
    const allRows = [];

    const rows12 = MONTHS.map((_, i) => {
        const rows = getMonthRows(yr, i);
        allRows.push(...rows);
        const tot  = rows.reduce((s, r) => s + r.amt, 0);
        const gc   = rows.reduce((s, r) => s + r.amt, 0); // all GCash
        const dp   = rows.length * 500;
        grandTotal += tot; grandGCash += gc;
        grandCount += rows.length;
        return { month: i, rows, tot, gc, dp };
    });

    document.getElementById('rev-yearly-tbody').innerHTML = rows12.map(({ month, rows, tot, gc, dp }) => {
        const empty = rows.length === 0;
        return `<tr class="${empty ? 'row-no-data' : ''}">
        <td class="tdn">${MONTHS[month]}</td>
        <td style="text-align:center;">${empty ? '—' : rows.length}</td>
        <td class="tdm">${empty ? '—' : fmt(gc)}</td>
        <td class="tdm">${empty ? '—' : fmt(dp)}</td>
        <td class="tdm" style="font-weight:600;color:var(--t1);">${empty ? '—' : fmt(tot)}</td>
        </tr>`;
    }).join('')
    + `<tr class="tr-total">
    <td>TOTAL ${yr}</td>
    <td style="text-align:center;" class="tdm">${grandCount}</td>
    <td class="tdm">${fmt(grandGCash)}</td>
    <td class="tdm">${fmt(grandCount * 500)}</td>
    <td class="tdm">${fmt(grandTotal)}</td>
    </tr>`;

    renderSummary(allRows);
}

/* ────────── REVENUE: MAIN RENDER ────────── */
function revRender() {
    const yr = getRevYear();
    const mo = getRevMonth();
    const monthSel = document.getElementById('rev-month');
    monthSel.disabled = (revMode === 'yearly');

    if (revMode === 'monthly') {
        renderMonthlyTable(yr, mo);
    } else {
        renderYearlyTable(yr);
    }
}

/* ────────── REVENUE: EXPORT CSV ────────── */
function exportCSV() {
    const yr = getRevYear();
    const mo = getRevMonth();
    let rows, filename, headers;

    if (revMode === 'monthly') {
        rows = getMonthRows(yr, mo);
        filename = `Revenue_${MONTHS[mo]}_${yr}.csv`;
        headers = ['Booking ID', 'Guest Name', 'Room', 'Nights', 'Amount (PHP)', 'Payment Method', 'Date', 'Status'];
        const csv = [
            headers.join(','),
            ...rows.map(r => [r.id, `"${r.guest}"`, `"${r.room}"`, r.nights, r.amt, r.method, r.date, r.status].join(','))
        ].join('\n');
        downloadCSV(csv, filename);
    } else {
        filename = `Revenue_FullYear_${yr}.csv`;
        headers = ['Month', 'No. of Bookings', 'GCash Collections (PHP)', 'Downpayments (PHP)', 'Total Revenue (PHP)'];
        const lines = MONTHS.map((mname, i) => {
            const r = getMonthRows(yr, i);
            const tot = r.reduce((s, x) => s + x.amt, 0);
            const gc  = tot; // all GCash
            const dp  = r.length * 500;
            return [mname, r.length, gc, dp, tot].join(',');
        });
        const csv = [headers.join(','), ...lines].join('\n');
        downloadCSV(csv, filename);
    }
}

function downloadCSV(content, filename) {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

/* ────────── REVENUE: MODE TABS ────────── */
document.querySelectorAll('.rev-mode-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.rev-mode-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.rview').forEach(v => v.classList.remove('active'));
        tab.classList.add('active');
        revMode = tab.dataset.rv;
        document.getElementById('rv-' + tab.dataset.rv).classList.add('active');

        // Toggle visibility of month selector hint
        const searchBox = document.getElementById('rev-search-box');
        if (searchBox) searchBox.style.display = revMode === 'monthly' ? '' : 'none';

        revRender();
    });
});

/* ────────── REVENUE: SEARCH ────────── */
document.addEventListener('DOMContentLoaded', () => {
    const si = document.getElementById('rev-search-input');
    if (si) {
        si.addEventListener('input', () => {
            revSearch = si.value;
            revRender();
        });
    }
});

/* ────────── NAVIGATION ────────── */
const SMETA = {
    dashboard: { t: 'Dashboard',    s: "Welcome back! Here's what's happening today." },
    bookings:  { t: 'Bookings',     s: 'View and manage all guest reservations.' },
    payments:  { t: 'Payments',     s: 'Track all transactions and payment records.' },
    revenue:   { t: 'Revenue',      s: 'Track monthly and yearly income at a glance.' },
};

function navigate(id) {
    document.querySelectorAll('.sitem').forEach(n => n.classList.remove('active'));
    const navItem = document.querySelector(`.sitem[data-sec="${id}"]`);
    if (navItem) navItem.classList.add('active');

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const sec = document.getElementById('sec-' + id);
    if (sec) {
        sec.classList.add('active');
        sec.style.animation = 'none';
        sec.offsetHeight; // force reflow
        sec.style.animation = '';
    }

    const m = SMETA[id] || { t: id, s: '' };
    document.getElementById('htitle').textContent = m.t;
    document.getElementById('hsub').textContent   = m.s;

    // Re-render revenue when navigating to it
    if (id === 'revenue') revRender();
}

document.querySelectorAll('.sitem').forEach(n => {
    n.addEventListener('click', () => navigate(n.dataset.sec));
});

/* ────────── DATE HELPERS ────────── */
function fmtDate(iso) {
    const [y, m, d] = iso.split('-');
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${months[parseInt(m)-1]} ${parseInt(d)}, ${y}`;
}

/* ────────── BOOKINGS TABLE ────────── */
function renderB(data) {
    // Sort by check-in date ascending (soonest/most urgent first)
    const sorted = [...data].sort((a, b) => new Date(a.checkIn) - new Date(b.checkIn));
    document.getElementById('btbody').innerHTML = sorted.map(b =>
    `<tr>
    <td class="tdm">#${String(b.id).padStart(4, '0')}</td>
    <td class="tdn">${b.guest}</td>
    <td>${b.room}</td>
    <td style="text-align:center;">${b.guests}</td>
    <td><strong>${fmtDate(b.checkIn)}</strong></td>
    <td>${fmtDate(b.checkOut)}</td>
    <td>${mtTag()}</td>
    <td style="color:var(--t3);font-size:12.5px;">${fmtDate(b.bookedOn)}</td>
    </tr>`
    ).join('');
}

function filterB() {
    const q  = (document.getElementById('bs').value  || '').toLowerCase();
    renderB(BOOKINGS.filter(b =>
    !q || (b.guest + b.room).toLowerCase().includes(q)
    ));
}

/* ────────── PAYMENTS TABLE ────────── */
function renderP(data) {
    document.getElementById('ptbody').innerHTML = data.map(p =>
    `<tr>
    <td class="tdm">${p.id}</td>
    <td class="tdn">${p.guest}</td>
    <td>${p.room}</td>
    <td class="tdm">${fmt(p.amt)}</td>
    <td>${mtTag()}</td>
    <td>${p.date}</td>
    <td><span class="pill paid">Paid</span></td>
    </tr>`
    ).join('');
}

function filterP() {
    const q = (document.getElementById('ps').value || '').toLowerCase();
    renderP(PAYMENTS.filter(p =>
    !q || (p.guest + p.id).toLowerCase().includes(q)
    ));
}

/* ────────── DATE CHIP ────────── */
document.getElementById('dchip').textContent = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

/* ────────── INIT ────────── */
function init() {
    filterB();
    filterP();

    // Default: 2025 Jan, monthly view
    revMode = 'monthly';
    document.getElementById('rev-year').value  = '2025';
    document.getElementById('rev-month').value = '0';
    document.getElementById('rev-month').disabled = false;

    // Reset search
    revSearch = '';
    const si = document.getElementById('rev-search-input');
    if (si) si.value = '';

    revRender();
    navigate('dashboard');
}

// Auto-init on load (no login)
document.addEventListener('DOMContentLoaded', init);
