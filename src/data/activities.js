import mechaCover from '../assets/image/activities/mecha-meetup-1/cover.webp';
import mechaGroup from '../assets/image/activities/mecha-meetup-1/group.webp';
import mechaWorkbench from '../assets/image/activities/mecha-meetup-1/workbench.webp';

export const activityCategories = [
    'All',
    'Workshop',
    'Gathering',
    'Recruitment',
    'Achievement',
];

export const activities = [
    {
        id: 'mecha-meet-up-1',
        title: 'Mecha Meet Up! 1',
        date: 'May 07, 2026',
        location: 'Balikpapan',
        category: 'Gathering',
        division: 'Mechatronica',
        cabinet: 'Kabinet Evolutix',
        description:
            'A collaborative hangout and hands-on sharing session by the Mechatronica department, bringing members together to tinker with circuits, test omnidirectional robot prototypes, exchange technical experience, and strengthen team bonds.',
        highlights: ['Hands-on Prototyping', 'Knowledge Sharing', 'Team Bonding'],
        photos: [
            { src: mechaCover, caption: 'Mecha Meet Up! 1: Full Crew & Prototype' },
            { src: mechaGroup, caption: 'Mecha Meet Up! 1: Gathering Session' },
            { src: mechaWorkbench, caption: 'Soldering, Multimeter & Circuit Workbench' },
        ],
        igUrl: 'https://www.instagram.com/robotik.itk/p/DYbZdoLkyyn/',
    },
    {
        id: 'welcome-party-staff-magang-programming',
        title: 'Welcome Party Staff Magang Programming',
        date: '2026',
        location: 'ITK Balikpapan',
        category: 'Gathering',
        division: 'Programming',
        cabinet: 'Kabinet Evolutix',
        description:
            'A warm welcome session for the newly accepted Programming intern staff, introducing department culture, ongoing robotics projects, and connecting new interns with senior members and expert staff.',
        highlights: ['Intern Onboarding', 'Division Intro', 'Networking'],
        photos: [],
        pendingPhotos: true,
    },
    {
        id: 'pkrm-2026',
        title: 'Pelatihan Ketat Robotik Mengoding (PKRM)',
        date: 'Oct 17, 2026',
        location: 'Labter 1, Lab Komputer A',
        category: 'Workshop',
        division: 'Programming',
        cabinet: 'Kabinet Evolutix',
        description:
            'Intensive hands-on robotic programming training covering ESP32 fundamentals using Arduino IDE, from GPIO, sensor reading, buzzer & LED outputs, to building a DHT22 fire-alarm mini-project simulated on Wokwi.',
        highlights: ['ESP32 & Arduino IDE', 'DHT22 + Wokwi Simulation', 'Live Coding & Debugging'],
        photos: [],
        igUrl: 'https://www.instagram.com/robotik.itk/p/DfCRrcck2UH/',
    },
    {
        id: 'oprec-staff-magang-2026',
        title: 'Open Recruitment Staf Magang 2026',
        date: 'Nov 05 to 14, 2026',
        location: 'ITK Balikpapan',
        category: 'Recruitment',
        division: 'Partnership & Development',
        cabinet: 'Kabinet Evolutix',
        description:
            'Recruitment program welcoming ITK Class of 2026 students to explore robotics technology, team management, and competition preparation alongside UKM Robotik ITK.',
        highlights: ['Batch 2026', 'Cross-Division Selection', 'Final Announcement Nov 14'],
        photos: [],
        igUrl: 'https://www.instagram.com/robotik.itk/p/DfuXs2REzox/',
    },
    {
        id: 'solidworks-3d-training',
        title: 'Pelatihan 3D Design SolidWorks',
        date: 'Sep 13, 2026',
        location: 'Lab Komputer A',
        category: 'Workshop',
        division: 'Mechatronica',
        cabinet: 'Kabinet Evolutix',
        description:
            'Practical CAD workshop introducing 3D mechanical modeling in SolidWorks to help members design robot structures, brackets, and custom hardware assemblies.',
        highlights: ['3D CAD Modeling', 'Mechanical Design', 'Hands-on Lab'],
        photos: [],
        igUrl: 'https://www.instagram.com/robotik.itk/p/Ddq7F52EzLc/',
    },
    {
        id: 'welcome-party-evolutix',
        title: 'Welcome Party Kabinet Evolutix',
        date: 'Jun 04, 2026',
        location: 'ITK Balikpapan',
        category: 'Gathering',
        division: 'Partnership & Development',
        cabinet: 'Kabinet Evolutix',
        description:
            'The official welcoming celebration for UKM Robotik ITK Kabinet Evolutix members, fostering camaraderie, alignment, and excitement to kick off a new year of innovation.',
        highlights: ['Cabinet Kickoff', 'All Divisions', 'Community Bonding'],
        photos: [],
        igUrl: 'https://www.instagram.com/robotik.itk/p/DZJx2fTk0IM/',
    },
];
