export const BRANCHES = ['Engineering', 'Science', 'Commerce', 'Arts', 'Management'];

export const seed = () => [
  ['Computer Science and Engineering','CSE','Engineering','Active',2001,120,18,'Block A','Dr. Anita Kulkarni'],
  ['Mechanical Engineering','MECH','Engineering','Active',1995,90,15,'Block B','Dr. Rajesh Patil'],
  ['Civil Engineering','CIVIL','Engineering','Inactive',1996,60,9,'Block C',''],
  ['Physics','PHY','Science','Active',1990,40,7,'Science Wing','Dr. Meera Joshi'],
  ['Commerce and Accounting','COM','Commerce','Active',1988,180,12,'Block D',''],
  ['Business Administration','MBA','Management','Active',2008,60,10,'Block E','Dr. Sameer Deshmukh'],
  ['English Literature','ENG','Arts','Inactive',1992,30,4,'Arts Wing',''],
].map(([name, code, branch, status, year, intake, faculty, location, hod], i) => ({
  id: String(i + 1), name, code, branch, status, year, intake, faculty, location,
  email: `${code.toLowerCase()}@college.example`, phone: `98765000${10 + i}`, about: '',
  hod: hod ? { name: hod, email: `hod.${code.toLowerCase()}@college.example`, phone: `98220000${10 + i}`, qualification: 'PhD', joined: '2018-07-01' } : null,
}));

const need = v => v ? '' : 'This field is required';
const mail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address';
const tel = v => /^[6-9]\d{9}$/.test(v) ? '' : 'Enter a 10-digit mobile number starting with 6 to 9';
const num = (a, b) => v => /^\d+$/.test(v) && +v >= a && +v <= b ? '' : `Enter a whole number from ${a} to ${b}`;

export const DEPT_FIELDS = [
  ['name','Department name','text', v => v.length >= 3 ? '' : 'Enter at least 3 characters'],
  ['code','Department code','text', v => /^[A-Z0-9]{2,8}$/i.test(v) ? '' : 'Use 2 to 8 letters or digits'],
  ['branch','Branch', BRANCHES, need],
  ['status','Status', ['Active','Inactive'], need],
  ['year','Year established','number', num(1800, new Date().getFullYear())],
  ['intake','Student intake','number', num(1, 2000)],
  ['faculty','Faculty count','number', num(0, 500)],
  ['location','Location','text', need],
  ['email','Department email','email', mail],
  ['phone','Contact number','tel', tel],
  ['about','Description (optional)','area', () => ''],
];

export const HOD_FIELDS = [
  ['name','HOD name','text', v => /^[A-Za-z. ]{3,}$/.test(v) ? '' : 'Use letters, spaces and dots (3 or more)'],
  ['email','Email','email', mail],
  ['phone','Mobile number','tel', tel],
  ['qualification','Qualification','text', need],
  ['joined','Joining date','date', v => !v ? 'Choose a date' : new Date(v) > new Date() ? 'Date cannot be in the future' : ''],
];
