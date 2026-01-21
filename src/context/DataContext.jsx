import React, { createContext, useState, useContext } from 'react';

const DataContext = createContext(null);

export const useData = () => useContext(DataContext);

// Initial Mock Data - Focused on Elderly & Adult Care
const INITIAL_CAREGIVERS = [
    {
        id: 1,
        name: 'Michelle Wright',
        location: 'Kingston 6',
        rating: 4.9,
        reviews: 42,
        rate: '$5,000/day',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        specialties: ['Mobility Support', 'Medication Mgmt', 'First Aid'],
        experience: '8 years',
        bio: 'Compassionate caregiver specializing in elderly support. I have extensive experience assisting seniors with daily mobility, medication adherence, and dignified companionship.',
        availability: 'Mon - Fri, 8am - 5pm'
    },
    {
        id: 2,
        name: 'Sade Kellerman',
        location: 'Kingston 8',
        rating: 5.0,
        reviews: 28,
        rate: '$3,800/day',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        specialties: ['Dementia Care', 'Social Wellness', 'Cooking'],
        experience: '5 years',
        bio: 'Dedicated professional focused on cognitive health and emotional well-being for aging adults. I pride myself on creating a calm, supportive environment for those in my care.',
        availability: 'Flexible, Weekends available'
    },
    {
        id: 3,
        name: 'Ann-Marie Rose',
        location: 'Kingston 10',
        rating: 4.8,
        reviews: 56,
        rate: '$6,000/day',
        image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        specialties: ['Post-Op Recovery', 'Mobility Aids', '24/7 Care'],
        experience: '12 years',
        bio: 'Senior care specialist with over a decade of experience in rehabilitative support and long-term care. Expert in managing complex daily routines with dignity and respect.',
        availability: 'Full-time Live-in/out'
    },
    {
        id: 4,
        name: 'Jody-Ann Miller',
        location: 'Cherry Gardens',
        rating: 4.8,
        reviews: 31,
        rate: '$4,500/day',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        specialties: ['Companion Care', 'Dietary Mgmt', 'Physical Therapy Assistant'],
        experience: '6 years',
        bio: 'Active and engaging caregiver who believes that companionship is the heart of elder care. I assist with exercise, nutrition, and daily tasks to maintain independence.',
        availability: 'Mon - Thu, 9am - 4pm'
    }
];

const INITIAL_JOBS = [
    {
        id: 1,
        title: 'Elderly Companion & Mobility Support',
        family: 'The Thompsons',
        location: 'Kingston 6',
        rate: '$800/hr',
        type: 'Full-time',
        posted: '2 days ago',
        description: 'Looking for a kind caregiver for our aging father. Primary needs are companionship, light meal prep, and mobility assistance.'
    },
    {
        id: 2,
        title: 'Weekend Respite Care',
        family: 'Williams Family',
        location: 'Kingston 10',
        rate: '$700/hr',
        type: 'Part-time',
        posted: '1 day ago',
        description: 'Seeking a reliable caregiver for weekend support for a senior with early-stage dementia.'
    },
    {
        id: 3,
        title: 'Morning Wellness Check',
        family: 'Mrs. Davis',
        location: 'Barbican',
        rate: '$650/hr',
        type: 'Part-time',
        posted: '3 hours ago',
        description: 'Assistance with morning routines, medication reminders, and breakfast for a vibrant senior.'
    }
];

export const DataProvider = ({ children }) => {
    const [nannies, setNannies] = useState(INITIAL_CAREGIVERS);
    const [jobs, setJobs] = useState(INITIAL_JOBS);

    // Filter Helpers
    const filterNannies = (location) => {
        if (!location || location === 'All Locations') return nannies;
        return nannies.filter(n => n.location.includes(location));
    };

    const filterJobs = (location) => {
        if (!location || location === 'All Locations') return jobs;
        return jobs.filter(j => j.location.includes(location));
    };

    const value = {
        nannies,
        jobs,
        filterNannies,
        filterJobs
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};
