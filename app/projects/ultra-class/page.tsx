import type { Metadata } from "next";

import CaseStudyAnimations from "../../components/CaseStudyAnimations";

export const metadata: Metadata = {
  title: "Ultra Class Case Study",

  description:
    "Explore Ultra Class, an AI-powered classroom engagement platform designed and developed by Sai Krishna Teja Nerusu using React, Node.js, Express and MongoDB.",

  keywords: [
    "Ultra Class",
    "AI Classroom Platform",
    "Classroom Engagement",
    "MERN Stack Project",
    "AI Question Clustering",
    "AI Session Summary",
    "Engagement Analysis",
    "Sai Krishna Teja Nerusu",
  ],

  openGraph: {
    title: "Ultra Class | AI Classroom Engagement Platform",
    description:
      "An AI-powered platform combining live questions, quizzes, engagement analytics, summaries and teaching recommendations.",
    type: "article",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ultra Class | AI Classroom Engagement Platform",
    description:
      "A full-stack AI classroom engagement platform created by Sai Krishna Teja Nerusu.",
  },
};


export default function UltraClassCaseStudy() {
    return (
        <main className="case-study-page">
            <CaseStudyAnimations />
            <header className="case-study-nav">
                <a className="logo" href="/">
                    <span className="logo-mark">S</span>
                    <span>SAI.OS</span>
                </a>

                <a className="case-study-back" href="/">
                    <span aria-hidden="true">←</span>
                    Back to portfolio
                </a>
            </header>

            {/* CASE STUDY HERO */}

            <section className="case-study-hero">
                <div className="case-study-hero-content">
                    <a className="case-study-breadcrumb" href="/#projects">
                        Projects / Ultra Class
                    </a>

                    <span className="case-study-label">Flagship project</span>

                    <h1>Ultra Class</h1>

                    <p className="case-study-tagline">
                        An AI-powered classroom engagement platform designed to improve
                        communication between students and lecturers.
                    </p>

                    <div className="case-study-tags">
                        <span>Full-Stack Development</span>
                        <span>Artificial Intelligence</span>
                        <span>UX Research</span>
                        <span>Responsive Web Application</span>
                    </div>
                </div>

                <div className="case-study-summary">
                    <div>
                        <span>My role</span>
                        <strong>Full-Stack Developer &amp; Researcher</strong>
                    </div>

                    <div>
                        <span>Project type</span>
                        <strong>MSc Dissertation Project</strong>
                    </div>

                    <div>
                        <span>Platform</span>
                        <strong>Mobile-Responsive Web Application</strong>
                    </div>

                    <div>
                        <span>Core stack</span>
                        <strong>React, Node.js, Express &amp; MongoDB</strong>
                    </div>
                </div>
            </section>

            {/* DASHBOARD IMAGE */}

            <section className="case-study-showcase">
                <div className="case-study-browser">
                    <div className="browser-toolbar">
                        <div className="browser-dots" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </div>

                        <div className="browser-address">
                            Ultra Class — Lecturer Dashboard
                        </div>
                    </div>

                    <img
                        src="/images/projects/ultra-class-dashboard.png"
                        alt="Ultra Class lecturer dashboard"
                    />
                </div>
            </section>

            {/* OVERVIEW */}

            <section className="case-study-content">
                <div className="case-study-section-heading">
                    <span>01</span>
                    <h2>Project overview</h2>
                </div>

                <div className="case-study-copy">
                    <p className="case-study-lead">
                        Ultra Class was created to make classroom communication more
                        accessible, structured and useful for both students and lecturers.
                    </p>

                    <p>
                        In a traditional classroom, some students may hesitate to ask
                        questions publicly, while lecturers can find it difficult to
                        identify common areas of confusion during a live session.
                    </p>

                    <p>
                        Ultra Class brings live questions, classroom sessions, quizzes,
                        engagement analytics and AI-supported insights into one
                        mobile-responsive platform.
                    </p>
                </div>
            </section>

            {/* THE PROBLEM */}

            <section className="case-study-content case-study-divider">
                <div className="case-study-section-heading">
                    <span>02</span>
                    <h2>The problem</h2>
                </div>

                <div className="case-study-copy">
                    <p className="case-study-lead">
                        Classroom engagement is difficult to understand when communication
                        is fragmented or limited to the most confident students.
                    </p>

                    <div className="problem-grid">
                        <article>
                            <span>01</span>
                            <h3>Limited participation</h3>
                            <p>
                                Students may avoid asking questions because of confidence,
                                time pressure or fear of speaking publicly.
                            </p>
                        </article>

                        <article>
                            <span>02</span>
                            <h3>Unstructured questions</h3>
                            <p>
                                Lecturers may receive several related questions without a
                                simple way to identify common themes.
                            </p>
                        </article>

                        <article>
                            <span>03</span>
                            <h3>Missing insights</h3>
                            <p>
                                Basic question counts do not clearly explain engagement,
                                sentiment or areas requiring additional teaching support.
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            {/* THE SOLUTION */}

            <section className="case-study-content case-study-divider">
                <div className="case-study-section-heading">
                    <span>03</span>
                    <h2>The solution</h2>
                </div>

                <div className="case-study-copy">
                    <p className="case-study-lead">
                        A role-based platform that supports classroom interaction before,
                        during and after a teaching session.
                    </p>

                    <div className="solution-list">
                        <article>
                            <span className="solution-number">01</span>

                            <div>
                                <h3>Live session management</h3>
                                <p>
                                    Lecturers create sessions and students join using a unique
                                    session code from a mobile or desktop device.
                                </p>
                            </div>
                        </article>

                        <article>
                            <span className="solution-number">02</span>

                            <div>
                                <h3>Anonymous classroom questions</h3>
                                <p>
                                    Students can submit questions during the session while
                                    lecturers manage, pin and mark questions as answered.
                                </p>
                            </div>
                        </article>

                        <article>
                            <span className="solution-number">03</span>

                            <div>
                                <h3>Interactive quizzes</h3>
                                <p>
                                    Lecturers can open and close MCQ polls while students submit
                                    one controlled attempt and review their results.
                                </p>
                            </div>
                        </article>

                        <article>
                            <span className="solution-number">04</span>

                            <div>
                                <h3>Published session summaries</h3>
                                <p>
                                    After a session ends, lecturers can publish a summary for
                                    participating students to access later.
                                </p>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* AI FEATURES */}

            <section className="case-study-ai">
                <div className="case-study-section-heading">
                    <span>04</span>
                    <h2>AI-powered features</h2>
                </div>

                <p className="case-study-lead">
                    The AI layer transforms classroom interactions into structured and
                    actionable teaching insights.
                </p>

                <div className="ai-gallery">
                    <article className="ai-gallery-item">
                        <div className="ai-gallery-heading">
                            <div>
                                <span>AI feature 01</span>
                                <h3>Question Clustering</h3>
                            </div>

                            <span className="ai-gallery-status">Implemented</span>
                        </div>

                        <div className="ai-gallery-image">
                            <img
                                src="/images/projects/ultra-class/question-clustering.png"
                                alt="Ultra Class AI question clustering interface"
                            />
                        </div>

                        <p>
                            Related student questions are organised into meaningful themes to help
                            lecturers identify common areas of confusion.
                        </p>
                    </article>

                    <article className="ai-gallery-item">
                        <div className="ai-gallery-heading">
                            <div>
                                <span>AI feature 02</span>
                                <h3>Session Summary</h3>
                            </div>

                            <span className="ai-gallery-status">Implemented</span>
                        </div>

                        <div className="ai-gallery-image">
                            <img
                                src="/images/projects/ultra-class/session-summary.png"
                                alt="Ultra Class AI session summary interface"
                            />
                        </div>

                        <p>
                            Classroom activity is transformed into a structured summary that the
                            lecturer can review before publishing it to students.
                        </p>
                    </article>

                    <article className="ai-gallery-item">
                        <div className="ai-gallery-heading">
                            <div>
                                <span>AI feature 03</span>
                                <h3>Engagement Analysis</h3>
                            </div>

                            <span className="ai-gallery-status">Implemented</span>
                        </div>

                        <div className="ai-gallery-image">
                            <img
                                src="/images/projects/ultra-class/engagement-analysis.png"
                                alt="Ultra Class engagement analysis dashboard"
                            />
                        </div>

                        <p>
                            Participation and question activity are presented as understandable
                            engagement and sentiment insights.
                        </p>
                    </article>

                    <article className="ai-gallery-item">
                        <div className="ai-gallery-heading">
                            <div>
                                <span>AI feature 04</span>
                                <h3>Teaching Recommendations</h3>
                            </div>

                            <span className="ai-gallery-status">Implemented</span>
                        </div>

                        <div className="ai-gallery-image">
                            <img
                                src="/images/projects/ultra-class/teaching-recommendations.png"
                                alt="Ultra Class AI teaching recommendations interface"
                            />
                        </div>

                        <p>
                            Lecturers receive practical recommendations based on questions,
                            engagement and unresolved classroom topics.
                        </p>
                    </article>
                </div>
            </section>

            {/* TECHNICAL IMPLEMENTATION */}

            <section className="case-study-content case-study-divider">
                <div className="case-study-section-heading">
                    <span>05</span>
                    <h2>Technical implementation</h2>
                </div>

                <div className="case-study-copy">
                    <p className="case-study-lead">
                        Ultra Class uses a modular MERN architecture with role-based access
                        for administrators, lecturers and students.
                    </p>

                    <div className="architecture-grid">
                        <article>
                            <span>Frontend</span>
                            <strong>React and Vite</strong>
                            <p>Responsive interfaces and role-specific dashboards.</p>
                        </article>

                        <article>
                            <span>Backend</span>
                            <strong>Node.js and Express</strong>
                            <p>REST APIs, business logic and session workflows.</p>
                        </article>

                        <article>
                            <span>Database</span>
                            <strong>MongoDB</strong>
                            <p>Users, sessions, questions, quizzes and AI analysis.</p>
                        </article>

                        <article>
                            <span>Security</span>
                            <strong>JWT and Role Validation</strong>
                            <p>Protected routes and role-based application access.</p>
                        </article>
                    </div>
                </div>
            </section>

            {/* LEARNING */}

            <section className="case-study-learning">
                <span className="section-label">Project reflection</span>

                <h2>What I learned</h2>

                <p>
                    Ultra Class strengthened my ability to design a complete product,
                    translate research requirements into software features and connect
                    frontend, backend, database and AI functionality into one reliable
                    system.
                </p>

                <a href="/#projects">
                    Return to portfolio
                    <span aria-hidden="true">→</span>
                </a>
            </section>

            <footer className="case-study-footer">
                <span>SAI.OS</span>
                <p>Ultra Class case study by Sai Krishna Teja Nerusu.</p>
            </footer>
        </main>
    );
}