import React, { useState } from 'react';
import courses from "../data/coursesData";
import Navbar from '../components/layouts/Navbar';
import Footer from '../components/layouts/Footer';
import CourseCard from '../components/home/Courses';

export default function Courses() {
    return (
        <>
        <Navbar />
        <CourseCard />
        <Footer />
        </>
  );
};
