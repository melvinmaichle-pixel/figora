import { useState, useRef, useLayoutEffect } from "react";
import gsap from "gsap";

const Admin = () => {
    const formRef = useRef(null);
    const [credentials, setCredentials] = useState({
        username: "",
        password: "",
    });
    const [error, setError] = useState("");

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                formRef.current.querySelectorAll(".animate-in"),
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.15,
                    duration: 0.8,
                    ease: "power3.out",
                    delay: 0.1,
                }
            );
        });
        return () => ctx.revert();
    }, []);

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
        setError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Add authentication logic here
        if (!credentials.username || !credentials.password) {
            setError("Please fill in all fields");
            return;
        }
        console.log("Login attempted:", credentials);
        // Add your authentication logic here
    };

    return (
        <div className="admin-page bg-slate-50 min-h-screen">
            <section className="admin-login py-12 sm:py-16 lg:py-24">
                <div className="container mx-auto px-4 sm:px-5">
                    <div 
                        ref={formRef}
                        className="max-w-md mx-auto bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-lg"
                    >
                        <div className="text-center mb-8 sm:mb-10">
                            <h1 
                                className="animate-in text-2xl sm:text-3xl lg:text-4xl font-bold text-ash-black mb-2"
                                style={{ fontFamily: "'Alika Misely', cursive" }}
                            >
                                Admin <span className="text-gradient">Login</span>
                            </h1>
                            <p 
                                className="animate-in text-sm sm:text-base text-dark-100"
                                style={{ fontFamily: "'Alika Misely', cursive" }}
                            >
                                Enter your credentials to continue
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="animate-in">
                                <label 
                                    htmlFor="username" 
                                    className="block text-sm font-medium text-ash-black mb-2"
                                    style={{ fontFamily: "'Alika Misely', cursive" }}
                                >
                                    Username
                                </label>
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    value={credentials.username}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl text-ash-black py-3 px-4 focus:outline-none focus:border-primary transition-colors text-base"
                                    style={{ fontFamily: "'Alika Misely', cursive" }}
                                    placeholder="Enter your username"
                                />
                            </div>

                            <div className="animate-in">
                                <label 
                                    htmlFor="password" 
                                    className="block text-sm font-medium text-ash-black mb-2"
                                    style={{ fontFamily: "'Alika Misely', cursive" }}
                                >
                                    Password
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    value={credentials.password}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl text-ash-black py-3 px-4 focus:outline-none focus:border-primary transition-colors text-base"
                                    style={{ fontFamily: "'Alika Misely', cursive" }}
                                    placeholder="Enter your password"
                                />
                            </div>

                            {error && (
                                <p className="animate-in text-red-500 text-sm text-center" style={{ fontFamily: "'Alika Misely', cursive" }}>
                                    {error}
                                </p>
                            )}

                            <div className="animate-in pt-4">
                                <button
                                    type="submit"
                                    className="magnetic-btn w-full btn-gradient py-3 px-6 sm:py-4 sm:px-8 rounded-full font-semibold text-sm sm:text-base"
                                    style={{ fontFamily: "'Alika Misely', cursive" }}
                                >
                                    Log In
                                </button>
                            </div>
                        </form>

                        <div className="animate-in mt-6 text-center">
                            <a 
                                href="#" 
                                className="text-sm text-primary hover:text-purple-700 transition-colors"
                                style={{ fontFamily: "'Alika Misely', cursive" }}
                            >
                                Forgot password?
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Admin;
