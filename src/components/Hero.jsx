import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Heart, Star } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-bl from-teal-50 to-transparent rounded-bl-[100px] opacity-60 pointer-events-none" />

            <div className="container grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 animate-slide-up">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-700 rounded-full text-sm font-semibold">
                        <ShieldCheck size={18} />
                        <span>Trusted by 500+ Families in Kingston</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
                        Find the <span className="text-gradient">Perfect Nanny</span> for Your Family
                    </h1>

                    <p className="text-lg text-gray-600 max-w-lg">
                        Connect with screened, experienced, and rated nannies in Jamaica.
                        Safe, reliable care for your little ones is just a click away.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link to="/nannies" className="btn btn-primary text-lg px-8">
                            Find a Nanny
                        </Link>
                        <Link to="/apply" className="btn btn-outline text-lg px-8">
                            I'm a Nanny
                        </Link>
                    </div>

                    <div className="flex items-center gap-4 pt-8 text-sm text-gray-500 font-medium">
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${20 + i}`} alt="User" />
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-col">
                            <div className="flex text-yellow-400">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                            </div>
                            <span>4.9/5 from verified parents</span>
                        </div>
                    </div>
                </div>

                <div className="relative animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    {/* Image Frame with Glass Effect */}
                    <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Happy Nanny with Child"
                            className="w-full h-auto object-cover"
                        />

                        {/* Floating Card */}
                        <div className="absolute bottom-6 left-6 right-6 glass p-4 rounded-xl flex items-center gap-4 animate-fade-in">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-red-500 shadow-sm">
                                <Heart fill="currentColor" size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900">Care with Love</h4>
                                <p className="text-sm text-gray-600">Background checked & verified</p>
                            </div>
                        </div>
                    </div>

                    {/* Decor Dots */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-100 rounded-full blur-3xl -z-10" />
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-teal-100 rounded-full blur-3xl -z-10" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
