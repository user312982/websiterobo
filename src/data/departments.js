import mainboardIcon from '../assets/image/organogram/mainboard/icon.webp';
import mainboardCover from '../assets/image/organogram/mainboard/cover.webp';
import mainboardLecturer from '../assets/image/organogram/mainboard/lecturer.webp';
import mainboardChairman from '../assets/image/organogram/mainboard/chairman.webp';
import mainboardVice from '../assets/image/organogram/mainboard/vice.webp';
import mainboardSecretary from '../assets/image/organogram/mainboard/secretary.webp';
import mainboardTreasurer from '../assets/image/organogram/mainboard/treasurer.webp';

import mechaIcon from '../assets/image/organogram/mecha/icon.webp';
import mechaCover from '../assets/image/organogram/mecha/cover.webp';
import mechaHead from '../assets/image/organogram/mecha/head.webp';
import mechaExpert from '../assets/image/organogram/mecha/expert.webp';
import mechaStaff1 from '../assets/image/organogram/mecha/staff1.webp';
import mechaStaff2 from '../assets/image/organogram/mecha/staff2.webp';

import progIcon from '../assets/image/organogram/prog/icon.webp';
import progCover from '../assets/image/organogram/prog/cover.webp';
import progHead from '../assets/image/organogram/prog/head.webp';
import progExpert from '../assets/image/organogram/prog/expert.webp';
import progStaff1 from '../assets/image/organogram/prog/staff1.webp';
import progStaff2 from '../assets/image/organogram/prog/staff2.webp';

import cbIcon from '../assets/image/organogram/cb/icon.webp';
import cbCover from '../assets/image/organogram/cb/cover.webp';
import cbHead from '../assets/image/organogram/cb/head.webp';
import cbExpert from '../assets/image/organogram/cb/expert.webp';
import cbStaff1 from '../assets/image/organogram/cb/staff1.webp';
import cbStaff2 from '../assets/image/organogram/cb/staff2.webp';

import pndIcon from '../assets/image/organogram/pnd/icon.webp';
import pndCover from '../assets/image/organogram/pnd/cover.webp';
import pndHead from '../assets/image/organogram/pnd/head.webp';
import pndExpert from '../assets/image/organogram/pnd/expert.webp';
import pndStaff1 from '../assets/image/organogram/pnd/staff1.webp';
import pndStaff2 from '../assets/image/organogram/pnd/staff2.webp';

export const depts = [
    {
        id: '01',
        name: 'Mainboard',
        cabinet: 'Kabinet Evolutix',
        desc: 'The highest executive leadership of UKM Robotik ITK, responsible for strategic decisions, organizational oversight, administration, and finance.',
        icon: mainboardIcon,
        themeColor: '#B45309', // Dark Bronze
        accentColor: '#FDE68A',
        crestIcon: 'tie',
        stripeStyle: 'double',
        stats: { projects: 0, members: 5, level: 'Command' },
        slides: [
            {
                label: 'Mainboard',
                tag: 'Group',
                image: mainboardCover,
                names: [
                    'Andi Azzumar Azra',
                    "Hasbi Ma'arif",
                    'Syahwa Novianti Eka Nugraha',
                    'Anisa Salsabila Zuandini',
                ],
            },
            {
                label: 'Lecturer',
                tag: 'Advisor',
                image: mainboardLecturer,
                names: ['Thorikul Huda, S.T., M.T'],
            },
            {
                label: 'Chairman',
                tag: 'Head',
                isHead: true,
                image: mainboardChairman,
                names: ['Andi Azzumar Azra'],
            },
            {
                label: 'Vice Chairman',
                tag: 'Executive',
                image: mainboardVice,
                names: ["Hasbi Ma'arif"],
            },
            {
                label: 'Secretary',
                tag: 'Executive',
                image: mainboardSecretary,
                names: ['Syahwa Novianti Eka Nugraha'],
            },
            {
                label: 'Treasurer',
                tag: 'Executive',
                image: mainboardTreasurer,
                names: ['Anisa Salsabila Zuandini'],
            },
        ],
        members: [
            { name: 'Thorikul Huda, S.T., M.T', role: 'Lecturer' },
            { name: 'Andi Azzumar Azra', role: 'Chairman' },
            { name: "Hasbi Ma'arif", role: 'Vice Chairman' },
            { name: 'Syahwa Novianti Eka Nugraha', role: 'Secretary' },
            { name: 'Anisa Salsabila Zuandini', role: 'Treasurer' },
        ],
    },
    {
        id: '02',
        name: 'Mechatronica',
        cabinet: 'Kabinet Evolutix',
        desc: 'Designing, building, and integrating mechanical structures and electrical systems, from motors and sensors to actuators and hardware testing.',
        icon: mechaIcon,
        themeColor: '#9F1239', // Deep Crimson
        accentColor: '#FECDD3',
        crestIcon: 'gear',
        stripeStyle: 'diagonal',
        stats: { projects: 0, members: 10, level: 'Artisan' },
        slides: [
            {
                label: 'Mechatronica',
                tag: 'Cover',
                image: mechaCover,
                names: ['Kabinet Evolutix, Mechatronica Division'],
            },
            {
                label: 'Head of Department',
                tag: 'Head',
                isHead: true,
                image: mechaHead,
                names: ['Ahmad Akhtar Chairullah Wahyudi'],
            },
            {
                label: 'Expert Staff',
                tag: 'Group',
                image: mechaExpert,
                names: [
                    'Kemal Ekta Ramadhani',
                    'Adi Pratama Lauwoto Lau',
                    'Atur Gideon Simanjuntak',
                    'Muhammad Daffa Naufal',
                ],
            },
            {
                label: 'Staff',
                tag: 'Group 1',
                image: mechaStaff1,
                names: [
                    'Haris Nugroho',
                    'Moch. Diswar Cahya Ramadani',
                    'Eunike Fienna Tangkilisan',
                ],
            },
            {
                label: 'Staff',
                tag: 'Group 2',
                image: mechaStaff2,
                names: ['Dienul Munawwar', 'Ariel Tjahaya'],
            },
        ],
        members: [
            { name: 'Ahmad Akhtar Chairullah Wahyudi', role: 'Head of Department' },
            { name: 'Adi Pratama Lauwoto Lau', role: 'Expert Staff' },
            { name: 'Atur Gideon Simanjuntak', role: 'Expert Staff' },
            { name: 'Kemal Ekta Ramadhani', role: 'Expert Staff' },
            { name: 'Muhammad Daffa Naufal', role: 'Expert Staff' },
            { name: 'Dienul Munawwar', role: 'Staff' },
            { name: 'Moch. Diswar Cahya Ramadani', role: 'Staff' },
            { name: 'Eunike Fienna Tangkilisan', role: 'Staff' },
            { name: 'Haris Nugroho', role: 'Staff' },
            { name: 'Ariel Tjahaya', role: 'Staff' },
        ],
    },
    {
        id: '03',
        name: 'Programming',
        cabinet: 'Kabinet Evolutix',
        desc: 'Developing robotics software and control systems covering logic, sensors, and hardware integration for intelligent, autonomous machines.',
        icon: progIcon,
        themeColor: '#1E3A8A', // Deep Navy
        accentColor: '#BFDBFE',
        crestIcon: 'keycap',
        stripeStyle: 'vertical',
        stats: { projects: 0, members: 9, level: 'Thinker' },
        slides: [
            {
                label: 'Programming',
                tag: 'Cover',
                image: progCover,
                names: ['Kabinet Evolutix, Programming Division'],
            },
            {
                label: 'Head of Department',
                tag: 'Head',
                isHead: true,
                image: progHead,
                names: ['Rhadyt Insan Faryabie'],
            },
            {
                label: 'Expert Staff',
                tag: 'Group',
                image: progExpert,
                names: [
                    'Muhammad Nabil Ihyalfikra',
                    'Muhammad Iqbal',
                    'Anantha Lokantara',
                ],
            },
            {
                label: 'Staff',
                tag: 'Group 1',
                image: progStaff1,
                names: [
                    'Muhammad Rizky Fathurony',
                    'Kenzo Faeyza Xavier',
                    'Muhamad Nabil Aiman Sumarna',
                ],
            },
            {
                label: 'Staff',
                tag: 'Group 2',
                image: progStaff2,
                names: [
                    'Endrawan Radhitya Ramadhani Saputra',
                    'Faishal Yusuf',
                ],
            },
        ],
        members: [
            { name: 'Rhadyt Insan Faryabie', role: 'Head of Department' },
            { name: 'Anantha Lokantara', role: 'Expert Staff' },
            { name: 'Muhammad Iqbal', role: 'Expert Staff' },
            { name: 'Muhammad Nabil Ihyalfikra', role: 'Expert Staff' },
            { name: 'Kenzo Faeyza Xavier', role: 'Staff' },
            { name: 'Muhammad Rizky Fathurony', role: 'Staff' },
            { name: 'Faishal Yusuf', role: 'Staff' },
            { name: 'Muhamad Nabil Aiman Sumarna', role: 'Staff' },
            { name: 'Endrawan Radhitya Ramadhani Saputra', role: 'Staff' },
        ],
    },
    {
        id: '04',
        name: 'Creative Branding',
        cabinet: 'Kabinet Evolutix',
        desc: 'Shaping visual identity and creative publications by producing engaging content, managing social media, and showcasing robotics innovations.',
        icon: cbIcon,
        themeColor: '#581C87', // Deep Violet
        accentColor: '#E9D5FF',
        crestIcon: 'palette',
        stripeStyle: 'cross',
        stats: { projects: 0, members: 8, level: 'Creativity' },
        slides: [
            {
                label: 'Creative Branding',
                tag: 'Cover',
                image: cbCover,
                names: ['Kabinet Evolutix, Creative Branding Division'],
            },
            {
                label: 'Head of Department',
                tag: 'Head',
                isHead: true,
                image: cbHead,
                names: ['Rianto Uskalion Stiono'],
            },
            {
                label: 'Expert Staff',
                tag: 'Group',
                image: cbExpert,
                names: [
                    'Christian Berkah Hutasoit',
                    'Aurora Widhi Cahyani',
                    'Faris Fadillah',
                ],
            },
            {
                label: 'Staff',
                tag: 'Group 1',
                image: cbStaff1,
                names: ['Niken Qinata Rahayu', 'Muh. Faizubaidillah H.'],
            },
            {
                label: 'Staff',
                tag: 'Group 2',
                image: cbStaff2,
                names: ['M Arya Satya', 'Hannastasia Pujianto'],
            },
        ],
        members: [
            { name: 'Rianto Uskalion Stiono', role: 'Head of Department' },
            { name: 'Aurora Widhi Cahyani', role: 'Expert Staff' },
            { name: 'Christian Berkah Hutasoit', role: 'Expert Staff' },
            { name: 'Faris Fadillah', role: 'Expert Staff' },
            { name: 'Niken Qinata Rahayu', role: 'Staff' },
            { name: 'Hannastasia Pujianto', role: 'Staff' },
            { name: 'Muh. Faizubaidillah H.', role: 'Staff' },
            { name: 'M Arya Satya', role: 'Staff' },
        ],
    },
    {
        id: '05',
        name: 'Partnership & Development',
        cabinet: 'Kabinet Evolutix',
        desc: 'Managing external collaborations and internal growth by building strategic partnerships while fostering a cohesive and sustainable team environment.',
        icon: pndIcon,
        themeColor: '#064E3B', // Deep Forest Green
        accentColor: '#A7F3D0',
        crestIcon: 'globe',
        stripeStyle: 'horizontal',
        stats: { projects: 0, members: 9, level: 'Diplomat' },
        slides: [
            {
                label: 'Partnership & Development',
                tag: 'Cover',
                image: pndCover,
                names: ['Kabinet Evolutix, Partnership & Development Division'],
            },
            {
                label: 'Head of Department',
                tag: 'Head',
                isHead: true,
                image: pndHead,
                names: ["Syahri Nasta'in"],
            },
            {
                label: 'Expert Staff',
                tag: 'Group',
                image: pndExpert,
                names: [
                    'Febry Ramatuloh',
                    'Atha Shalsabilla',
                    'Nabilah Al Fadiyah',
                ],
            },
            {
                label: 'Staff',
                tag: 'Group 1',
                image: pndStaff2,
                names: [
                    'Ananda Daffa Athila Wirajasa',
                    'Nur Alif',
                    'Aldy Prasetyo Nugroho',
                ],
            },
            {
                label: 'Staff',
                tag: 'Group 2',
                image: pndStaff1,
                names: ['Juwant Abiyu Balpa', 'Hanif Rizqy Fadhilah'],
            },
        ],
        members: [
            { name: "Syahri Nasta'in", role: 'Head of Department' },
            { name: 'Atha Shalsabilla', role: 'Expert Staff' },
            { name: 'Febry Ramatuloh', role: 'Expert Staff' },
            { name: 'Nabilah Al Fadiyah', role: 'Expert Staff' },
            { name: 'Juwant Abiyu Balpa', role: 'Staff' },
            { name: 'Ananda Daffa Athila Wirajasa', role: 'Staff' },
            { name: 'Nur Alif', role: 'Staff' },
            { name: 'Hanif Rizqy Fadhilah', role: 'Staff' },
            { name: 'Aldy Prasetyo Nugroho', role: 'Staff' },
        ],
    },
];
