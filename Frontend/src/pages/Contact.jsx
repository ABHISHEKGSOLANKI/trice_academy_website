import React from 'react';
import Navbar from '../components/layouts/Navbar';
import Footer from '../components/layouts/Footer';

export default function Contact() {
    return (
        <>
            <Navbar />
            <div className="pt-24">
                <div className="text-center">
                    <section className="font-bold text-4xl bg-primary">
                        <h1>Contact Us</h1>
                        <p>We'd love to hear from you!</p>
                    </section>
                    <div className="max-w-100 mx-auto p-6">
                        <form className="bg-white shadow-xl rounded px-8 pt-6 pb-8 mb-10 border border-gray-600">
                            <div className="mb-4">
                                <input className="shadow appearance-none border rounded w-full py-2 px-3
                                 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" 
                                 id="name" type="text" placeholder="Your Name">
                                </input>
                            </div>
                            <div className="mb-4">
                                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="Your Email" />
                            </div>
                            <div className="mb-4">
                                <textarea className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="message" placeholder="Your Message" rows="4"></textarea>
                            </div>
                            <div>
                                <button className="bg-blue-500 hover:bg-blue-700
                                 text-white font-bold py-2 px-4 rounded focus:outline-none 
                                 focus:shadow-outline items-center" type="submit">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};


