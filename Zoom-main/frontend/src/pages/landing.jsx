
// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import '../App.css';

// export default function LandingPage() {

//     const navigate = useNavigate();

//     const features = [
//         {
//             icon: '🎥',
//             title: 'HD Video Calls',
//             description: 'Enjoy crystal-clear video and audio for a better communication experience.'
//         },
//         {
//             icon: '🔒',
//             title: 'Secure Meetings',
//             description: 'Connect with your loved ones through private and secure meetings.'
//         },
//         {
//             icon: '💬',
//             title: 'Live Chat',
//             description: 'Share messages instantly while enjoying your video conversations.'
//         },
//         {
//             icon: '🌍',
//             title: 'Connect Anywhere',
//             description: 'Stay connected with friends, family and colleagues from anywhere.'
//         },
//         {
//             icon: '⚡',
//             title: 'Easy to Use',
//             description: 'Create or join meetings quickly with a simple and friendly interface.'
//         },
//         {
//             icon: '👥',
//             title: 'Group Meetings',
//             description: 'Bring everyone together and enjoy conversations with multiple people.'
//         }
//     ];

//     return (

//         <div className="landingPageContainer">

//             {/* ================= NAVIGATION ================= */}

//             <nav>

//                 <div className="navHeader">
//                     <h2>
//                         Apna Video Call<span>.</span>
//                     </h2>
//                 </div>

//                 <div className="navlist">

//                     <p onClick={() => navigate('/aljk23')}>
//                         Join as Guest
//                     </p>

//                     <p onClick={() => navigate('/auth')}>
//                         Register
//                     </p>

//                     <p onClick={() => navigate('/auth')}>
//                         Login
//                     </p>

//                 </div>

//             </nav>


//             {/* ================= HERO SECTION ================= */}

//             <section className="landingMainContainer">

//                 <div className="heroContent">

//                     <div className="heroBadge">
//                         <span className="statusDot"></span>
//                         Simple. Secure. Connected.
//                     </div>

//                     <h1>
//                         Connect with your
//                         <span> loved Ones.</span>
//                     </h1>

//                     <p>
//                         Distance should never be a barrier to meaningful
//                         conversations. Experience seamless video calling
//                         and stay closer to the people who matter.
//                     </p>

//                     <div className="heroButtons">

//                         <Link to="/auth" className="primaryButton">
//                             Get Started <span>→</span>
//                         </Link>

//                         <Link to="/aljk23" className="secondaryButton">
//                             Join as Guest
//                         </Link>

//                     </div>

//                     <div className="heroNote">
//                         ✨ Bring people closer, one call at a time.
//                     </div>

//                 </div>


//                 {/* HERO IMAGE */}

//                 <div className="heroVisual">

//                     <div className="heroGlow"></div>

//                     <img
//                         src="/mobile.png"
//                         alt="Video calling illustration"
//                     />

//                     {/* Connection Card */}

//                     <div className="floatingCard">

//                         <div className="connectionIcon">

//                             <span className="onlineDot"></span>

//                             <span className="connectionSymbol">
//                                 ✓
//                             </span>

//                         </div>

//                         <div className="connectionText">

//                             <h4>You're connected!</h4>

//                             <p>
//                                 Making moments together ❤️
//                             </p>

//                         </div>

//                         <div className="connectionBadge">
//                             LIVE
//                         </div>

//                     </div>


//                     {/* Right Side Card */}

//                     <div className="rightSideCard">
//                         <span>💬</span>
//                         <p>Every call brings us closer ❤️</p>
//                     </div>

//                 </div>

//             </section>


//             {/* ================= FEATURES SECTION ================= */}

//             <section className="featuresSection">

//                 <div className="sectionHeading">

//                     <span>OUR FEATURES</span>

//                     <h2>
//                         Everything you need to stay connected.
//                     </h2>

//                     <p>
//                         Powerful features designed to make every conversation
//                         feel closer and more meaningful.
//                     </p>

//                 </div>


//                 <div className="featuresGrid">

//                     {features.map((feature, index) => (

//                         <div className="featureCard" key={index}>

//                             <div className="featureIcon">
//                                 {feature.icon}
//                             </div>

//                             <h3>
//                                 {feature.title}
//                             </h3>

//                             <p>
//                                 {feature.description}
//                             </p>

//                             <div className="featureArrow">
//                                 ↗
//                             </div>

//                         </div>

//                     ))}

//                 </div>

//             </section>


//             {/* ================= WHY CHOOSE US ================= */}

//             <section className="whySection">

//                 <div className="whyContent">

//                     <div className="whyBadge">
//                         <span className="statusDot"></span>
//                         WHY APNA VIDEO CALL?
//                     </div>

//                     <h2>
//                         More than just a
//                         <span> video call.</span>
//                     </h2>

//                     <p>
//                         We believe technology should bring people closer.
//                         Enjoy meaningful conversations with the people
//                         who matter, anytime and anywhere.
//                     </p>

//                     <Link to="/auth" className="primaryButton">
//                         Start Connecting <span>→</span>
//                     </Link>

//                     <div className="whyTrustText">
//                         ❤️ Made for meaningful connections
//                     </div>

//                 </div>


//                 {/* WHY STATS */}

//                 <div className="whyStats">

//                     <div className="statCard">

//                         <div className="statIcon">
//                             ✨
//                         </div>

//                         <div>
//                             <h3>01</h3>
//                             <p>Simple Experience</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>


//                     <div className="statCard">

//                         <div className="statIcon">
//                             ⚡
//                         </div>

//                         <div>
//                             <h3>02</h3>
//                             <p>Real-time Communication</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>


//                     <div className="statCard">

//                         <div className="statIcon">
//                             🌍
//                         </div>

//                         <div>
//                             <h3>03</h3>
//                             <p>Connect From Anywhere</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>

//                 </div>

//             </section>


//             {/* ================= CTA SECTION ================= */}

//             <section className="ctaSection">

//                 <div className="ctaGlow"></div>

//                 <div className="ctaContent">

//                     <div className="ctaIcon">
//                         💬
//                     </div>

//                     <span className="ctaTag">
//                         YOUR NEXT CONVERSATION STARTS HERE
//                     </span>

//                     <h2>
//                         Ready to <span>connect?</span>
//                     </h2>

//                     <p>
//                         Distance means nothing when someone means everything.
//                         Start your video call today!
//                     </p>

//                     <Link to="/auth" className="ctaButton">
//                         Get Started Now <span>→</span>
//                     </Link>

//                     <div className="ctaNote">
//                         <span className="statusDot"></span>
//                         Simple • Secure • Connected
//                     </div>

//                 </div>

//             </section>


//             {/* ================= FOOTER ================= */}

//             <footer className="landingFooter">

//                 <div className="footerMain">


//                     {/* BRAND */}

//                     <div className="footerBrand">

//                         <h2>
//                             Apna Video Call<span>.</span>
//                         </h2>

//                         <p>
//                             Bringing people closer, wherever they are.
//                             Making every conversation meaningful.
//                         </p>

//                         <div className="footerSocial">
//                             <span>❤️</span>
//                             <span>🌍</span>
//                             <span>💬</span>
//                         </div>

//                     </div>


//                     {/* QUICK LINKS */}

//                     <div className="footerLinks">

//                         <h3>Quick Links</h3>

//                         <Link to="/">
//                             Home
//                         </Link>

//                         <Link to="/auth">
//                             Register
//                         </Link>

//                         <Link to="/auth">
//                             Login
//                         </Link>

//                         <Link to="/aljk23">
//                             Join as Guest
//                         </Link>

//                     </div>


//                     {/* CONTACT */}

//                     <div className="footerContact">

//                         <h3>Stay Connected</h3>

//                         <p>
//                             Every call brings people closer.
//                         </p>

//                         <Link to="/auth" className="footerStartButton">
//                             Start a Call →
//                         </Link>

//                     </div>

//                 </div>


//                 {/* COPYRIGHT */}

//                 <div className="footerBottom">

//                     <p>
//                         © 2026 Apna Video Call. All rights reserved.
//                     </p>

//                     <p>
//                         Made with ❤️ for better connections.
//                     </p>

//                 </div>

//             </footer>

//         </div>

//     );

// }



// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import '../App.css';

// export default function LandingPage() {

//     const navigate = useNavigate();

//     const features = [
//         {
//             icon: '🎥',
//             title: 'HD Video Calls',
//             description: 'Enjoy crystal-clear video and audio for a better communication experience.'
//         },
//         {
//             icon: '🔒',
//             title: 'Secure Meetings',
//             description: 'Connect with your loved ones through private and secure meetings.'
//         },
//         {
//             icon: '💬',
//             title: 'Live Chat',
//             description: 'Share messages instantly while enjoying your video conversations.'
//         },
//         {
//             icon: '🌍',
//             title: 'Connect Anywhere',
//             description: 'Stay connected with friends, family and colleagues from anywhere.'
//         },
//         {
//             icon: '⚡',
//             title: 'Easy to Use',
//             description: 'Create or join meetings quickly with a simple and friendly interface.'
//         },
//         {
//             icon: '👥',
//             title: 'Group Meetings',
//             description: 'Bring everyone together and enjoy conversations with multiple people.'
//         }
//     ];

//     return (

//         <div className="landingPageContainer">

//             {/* ================= NAVIGATION ================= */}

//             <nav>

//                 <div className="navHeader">
//                     <h2>
//                         Apna Video Call<span>.</span>
//                     </h2>
//                 </div>

//                 <div className="navlist">

//                     <p onClick={() => navigate('/aljk23')}>
//                         Join as Guest
//                     </p>

//                     <p onClick={() => navigate('/auth')}>
//                         Register
//                     </p>

//                     <p onClick={() => navigate('/auth')}>
//                         Login
//                     </p>

//                 </div>

//             </nav>


//             {/* ================= HERO SECTION ================= */}

//             <section className="landingMainContainer">

//                 <div className="heroContent">

//                     <div className="heroBadge">
//                         <span className="statusDot"></span>
//                         Simple. Secure. Connected.
//                     </div>

//                     <h1>
//                         Connect with your
//                         <span> loved Ones.</span>
//                     </h1>

//                     <p>
//                         Distance should never be a barrier to meaningful
//                         conversations. Experience seamless video calling
//                         and stay closer to the people who matter.
//                     </p>

//                     <div className="heroButtons">

//                         <Link to="/auth" className="primaryButton">
//                             Get Started <span>→</span>
//                         </Link>

//                         <Link to="/aljk23" className="secondaryButton">
//                             Join as Guest
//                         </Link>

//                     </div>

//                     <div className="heroNote">
//                         ✨ Bring people closer, one call at a time.
//                     </div>

//                 </div>


//                 {/* ================= HERO IMAGE ================= */}

//                 <div className="heroVisual">

//                     <div className="heroGlow"></div>

//                     <img
//                         src="/mobile.png"
//                         alt="Video calling illustration"
//                     />


//                     {/* CONNECTION CARD */}

//                     <div className="floatingCard">

//                         <div className="connectionIcon">

//                             <span className="onlineDot"></span>

//                             <span className="connectionSymbol">
//                                 ✓
//                             </span>

//                         </div>


//                         <div className="connectionText">

//                             <h4>You're connected!</h4>

//                             <p>
//                                 Making moments together ❤️
//                             </p>

//                         </div>


//                         <div className="connectionBadge">
//                             LIVE
//                         </div>


//                         {/* RIGHT SIDE HD QUALITY */}

//                         <div className="connectionQuality">

//                             <div className="signalBars">

//                                 <span></span>
//                                 <span></span>
//                                 <span></span>
//                                 <span></span>

//                             </div>

//                             <div className="qualityText">

//                                 <h5>HD QUALITY</h5>

//                                 <p>Excellent connection</p>

//                             </div>

//                         </div>

//                     </div>


//                     {/* RIGHT SIDE DECORATIVE CARD */}

//                     <div className="rightSideCard">

//                         <span>💬</span>

//                         <p>
//                             Every call brings us closer ❤️
//                         </p>

//                     </div>

//                 </div>

//             </section>


//             {/* ================= FEATURES SECTION ================= */}

//             <section className="featuresSection">

//                 <div className="sectionHeading">

//                     <span>OUR FEATURES</span>

//                     <h2>
//                         Everything you need to stay connected.
//                     </h2>

//                     <p>
//                         Powerful features designed to make every conversation
//                         feel closer and more meaningful.
//                     </p>

//                 </div>


//                 <div className="featuresGrid">

//                     {features.map((feature, index) => (

//                         <div className="featureCard" key={index}>

//                             <div className="featureIcon">
//                                 {feature.icon}
//                             </div>

//                             <h3>
//                                 {feature.title}
//                             </h3>

//                             <p>
//                                 {feature.description}
//                             </p>

//                             <div className="featureArrow">
//                                 ↗
//                             </div>

//                         </div>

//                     ))}

//                 </div>

//             </section>


//             {/* ================= WHY CHOOSE US ================= */}

//             <section className="whySection">

//                 <div className="whyContent">

//                     <div className="whyBadge">
//                         <span className="statusDot"></span>
//                         WHY APNA VIDEO CALL?
//                     </div>

//                     <h2>
//                         More than just a
//                         <span> video call.</span>
//                     </h2>

//                     <p>
//                         We believe technology should bring people closer.
//                         Enjoy meaningful conversations with the people
//                         who matter, anytime and anywhere.
//                     </p>

//                     <Link to="/auth" className="primaryButton">
//                         Start Connecting <span>→</span>
//                     </Link>

//                     <div className="whyTrustText">
//                         ❤️ Made for meaningful connections
//                     </div>

//                 </div>


//                 {/* WHY STATS */}

//                 <div className="whyStats">

//                     <div className="statCard">

//                         <div className="statIcon">
//                             ✨
//                         </div>

//                         <div>
//                             <h3>01</h3>
//                             <p>Simple Experience</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>


//                     <div className="statCard">

//                         <div className="statIcon">
//                             ⚡
//                         </div>

//                         <div>
//                             <h3>02</h3>
//                             <p>Real-time Communication</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>


//                     <div className="statCard">

//                         <div className="statIcon">
//                             🌍
//                         </div>

//                         <div>
//                             <h3>03</h3>
//                             <p>Connect From Anywhere</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>

//                 </div>

//             </section>


//             {/* ================= CTA SECTION ================= */}

//             <section className="ctaSection">

//                 <div className="ctaGlow"></div>

//                 <div className="ctaContent">

//                     <div className="ctaIcon">
//                         💬
//                     </div>

//                     <span className="ctaTag">
//                         YOUR NEXT CONVERSATION STARTS HERE
//                     </span>

//                     <h2>
//                         Ready to <span>connect?</span>
//                     </h2>

//                     <p>
//                         Distance means nothing when someone means everything.
//                         Start your video call today!
//                     </p>

//                     <Link to="/auth" className="ctaButton">
//                         Get Started Now <span>→</span>
//                     </Link>

//                     <div className="ctaNote">
//                         <span className="statusDot"></span>
//                         Simple • Secure • Connected
//                     </div>

//                 </div>

//             </section>


//             {/* ================= FOOTER ================= */}

//             <footer className="landingFooter">

//                 <div className="footerMain">

//                     <div className="footerBrand">

//                         <h2>
//                             Apna Video Call<span>.</span>
//                         </h2>

//                         <p>
//                             Bringing people closer, wherever they are.
//                             Making every conversation meaningful.
//                         </p>

//                         <div className="footerSocial">
//                             <span>❤️</span>
//                             <span>🌍</span>
//                             <span>💬</span>
//                         </div>

//                     </div>


//                     <div className="footerLinks">

//                         <h3>Quick Links</h3>

//                         <Link to="/">Home</Link>

//                         <Link to="/auth">Register</Link>

//                         <Link to="/auth">Login</Link>

//                         <Link to="/aljk23">Join as Guest</Link>

//                     </div>


//                     <div className="footerContact">

//                         <h3>Stay Connected</h3>

//                         <p>
//                             Every call brings people closer.
//                         </p>

//                         <Link to="/auth" className="footerStartButton">
//                             Start a Call →
//                         </Link>

//                     </div>

//                 </div>


//                 <div className="footerBottom">

//                     <p>
//                         © 2026 Apna Video Call. All rights reserved.
//                     </p>

//                     <p>
//                         Made with ❤️ for better connections.
//                     </p>

//                 </div>

//             </footer>

//         </div>

//     );

// }



// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import '../App.css';

// export default function LandingPage() {

//     const navigate = useNavigate();

//     const features = [
//         {
//             icon: '🎥',
//             title: 'HD Video Calls',
//             description: 'Enjoy crystal-clear video and audio for a better communication experience.'
//         },
//         {
//             icon: '🔒',
//             title: 'Secure Meetings',
//             description: 'Connect with your loved ones through private and secure meetings.'
//         },
//         {
//             icon: '💬',
//             title: 'Live Chat',
//             description: 'Share messages instantly while enjoying your video conversations.'
//         },
//         {
//             icon: '🌍',
//             title: 'Connect Anywhere',
//             description: 'Stay connected with friends, family and colleagues from anywhere.'
//         },
//         {
//             icon: '⚡',
//             title: 'Easy to Use',
//             description: 'Create or join meetings quickly with a simple and friendly interface.'
//         },
//         {
//             icon: '👥',
//             title: 'Group Meetings',
//             description: 'Bring everyone together and enjoy conversations with multiple people.'
//         }
//     ];

//     return (

//         <div className="landingPageContainer">

//             {/* NAVIGATION */}

//             <nav>

//                 <div className="navHeader">
//                     <h2>
//                         Apna Video Call<span>.</span>
//                     </h2>
//                 </div>

//                 <div className="navlist">

//                     <p onClick={() => navigate('/aljk23')}>
//                         Join as Guest
//                     </p>

//                     <p onClick={() => navigate('/auth')}>
//                         Register
//                     </p>

//                     <p onClick={() => navigate('/auth')}>
//                         Login
//                     </p>

//                 </div>

//             </nav>


//             {/* HERO SECTION */}

//             <section className="landingMainContainer">

//                 <div className="heroContent">

//                     <div className="heroBadge">
//                         <span className="statusDot"></span>
//                         Simple. Secure. Connected.
//                     </div>

//                     <h1>
//                         Connect with your
//                         <span> loved Ones.</span>
//                     </h1>

//                     <p>
//                         Distance should never be a barrier to meaningful
//                         conversations. Experience seamless video calling
//                         and stay closer to the people who matter.
//                     </p>

//                     <div className="heroButtons">

//                         <Link to="/auth" className="primaryButton">
//                             Get Started <span>→</span>
//                         </Link>

//                         <Link to="/aljk23" className="secondaryButton">
//                             Join as Guest
//                         </Link>

//                     </div>

//                     <div className="heroNote">
//                         ✨ Bring people closer, one call at a time.
//                     </div>

//                 </div>


//                 {/* HERO VISUAL */}

//                 <div className="heroVisual">

//                     <div className="heroGlow"></div>

//                     <img
//                         src="/mobile.png"
//                         alt="Video calling illustration"
//                     />


//                     {/* CONNECTION CARD */}

//                     <div className="floatingCard">

//                         {/* LEFT SIDE */}

//                         <div className="connectionIcon">

//                             <span className="onlineDot"></span>

//                             <span className="connectionSymbol">
//                                 ✓✓
//                             </span>

//                         </div>

//                         <div className="connectionText">

//                             <h4>You're connected!</h4>

//                             <p>
//                                 Making moments together ❤️
//                             </p>

//                         </div>


//                         {/* LIVE BADGE */}

//                         <div className="connectionBadge">
//                             LIVE
//                         </div>


//                         {/* MIDDLE SECURITY INDICATOR */}

//                         <div className="connectionSecure">

//                             <span className="secureIcon">
//                                 🔒
//                             </span>

//                             <div className="secureText">

//                                 <h5>PRIVATE & SECURE</h5>

//                                 <p>Your call is protected</p>

//                             </div>

//                         </div>


//                         {/* RIGHT SIDE HD QUALITY */}

//                         <div className="connectionQuality">

//                             <div className="signalBars">

//                                 <span></span>
//                                 <span></span>
//                                 <span></span>
//                                 <span></span>

//                             </div>

//                             <div className="qualityText">

//                                 <h5>HD QUALITY</h5>

//                                 <p>Excellent connection</p>

//                             </div>

//                         </div>

//                     </div>


//                     {/* DECORATIVE CARD */}

//                     <div className="rightSideCard">

//                         <span>💬</span>

//                         <p>
//                             Every call brings us closer ❤️
//                         </p>

//                     </div>

//                 </div>

//             </section>


//             {/* FEATURES SECTION */}

//             <section className="featuresSection">

//                 <div className="sectionHeading">

//                     <span>OUR FEATURES</span>

//                     <h2>
//                         Everything you need to stay connected.
//                     </h2>

//                     <p>
//                         Powerful features designed to make every conversation
//                         feel closer and more meaningful.
//                     </p>

//                 </div>


//                 <div className="featuresGrid">

//                     {features.map((feature, index) => (

//                         <div className="featureCard" key={index}>

//                             <div className="featureIcon">
//                                 {feature.icon}
//                             </div>

//                             <h3>
//                                 {feature.title}
//                             </h3>

//                             <p>
//                                 {feature.description}
//                             </p>

//                             <div className="featureArrow">
//                                 ↗
//                             </div>

//                         </div>

//                     ))}

//                 </div>

//             </section>


//             {/* WHY CHOOSE US */}

//             <section className="whySection">

//                 <div className="whyContent">

//                     <div className="whyBadge">
//                         <span className="statusDot"></span>
//                         WHY APNA VIDEO CALL?
//                     </div>

//                     <h2>
//                         More than just a
//                         <span> video call.</span>
//                     </h2>

//                     <p>
//                         We believe technology should bring people closer.
//                         Enjoy meaningful conversations with the people
//                         who matter, anytime and anywhere.
//                     </p>

//                     <Link to="/auth" className="primaryButton">
//                         Start Connecting <span>→</span>
//                     </Link>

//                     <div className="whyTrustText">
//                         ❤️ Made for meaningful connections
//                     </div>

//                 </div>


//                 <div className="whyStats">

//                     <div className="statCard">

//                         <div className="statIcon">✨</div>

//                         <div>
//                             <h3>01</h3>
//                             <p>Simple Experience</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>


//                     <div className="statCard">

//                         <div className="statIcon">⚡</div>

//                         <div>
//                             <h3>02</h3>
//                             <p>Real-time Communication</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>


//                     <div className="statCard">

//                         <div className="statIcon">🌍</div>

//                         <div>
//                             <h3>03</h3>
//                             <p>Connect From Anywhere</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>

//                 </div>

//             </section>


//             {/* CTA SECTION */}

//             <section className="ctaSection">

//                 <div className="ctaGlow"></div>

//                 <div className="ctaContent">

//                     <div className="ctaIcon">
//                         💬
//                     </div>

//                     <span className="ctaTag">
//                         YOUR NEXT CONVERSATION STARTS HERE
//                     </span>

//                     <h2>
//                         Ready to <span>connect?</span>
//                     </h2>

//                     <p>
//                         Distance means nothing when someone means everything.
//                         Start your video call today!
//                     </p>

//                     <Link to="/auth" className="ctaButton">
//                         Get Started Now <span>→</span>
//                     </Link>

//                     <div className="ctaNote">
//                         <span className="statusDot"></span>
//                         Simple • Secure • Connected
//                     </div>

//                 </div>

//             </section>


//             {/* FOOTER */}

//             <footer className="landingFooter">

//                 <div className="footerMain">


//                     <div className="footerBrand">

//                         <h2>
//                             Apna Video Call<span>.</span>
//                         </h2>

//                         <p>
//                             Bringing people closer, wherever they are.
//                             Making every conversation meaningful.
//                         </p>

//                         <div className="footerSocial">
//                             <span>❤️</span>
//                             <span>🌍</span>
//                             <span>💬</span>
//                         </div>

//                     </div>


//                     <div className="footerLinks">

//                         <h3>Quick Links</h3>

//                         <Link to="/">Home</Link>
//                         <Link to="/auth">Register</Link>
//                         <Link to="/auth">Login</Link>
//                         <Link to="/aljk23">Join as Guest</Link>

//                     </div>


//                     <div className="footerContact">

//                         <h3>Stay Connected</h3>

//                         <p>
//                             Every call brings people closer.
//                         </p>

//                         <Link to="/auth" className="footerStartButton">
//                             Start a Call →
//                         </Link>

//                     </div>

//                 </div>


//                 <div className="footerBottom">

//                     <p>
//                         © 2026 Apna Video Call. All rights reserved.
//                     </p>

//                     <p>
//                         Made with ❤️ for better connections.
//                     </p>

//                 </div>

//             </footer>

//         </div>

//     );

// }


// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import '../App.css';

// export default function LandingPage() {

//     const navigate = useNavigate();

//     // AUTHENTICATION NAVIGATION
//     const openLogin = () => {
//         navigate('/auth', {
//             state: { mode: 'login' }
//         });
//     };

//     const openRegister = () => {
//         navigate('/auth', {
//             state: { mode: 'signup' }
//         });
//     };

//     const features = [
//         {
//             icon: '🎥',
//             title: 'HD Video Calls',
//             description: 'Enjoy crystal-clear video and audio for a better communication experience.'
//         },
//         {
//             icon: '🔒',
//             title: 'Secure Meetings',
//             description: 'Connect with your loved ones through private and secure meetings.'
//         },
//         {
//             icon: '💬',
//             title: 'Live Chat',
//             description: 'Share messages instantly while enjoying your video conversations.'
//         },
//         {
//             icon: '🌍',
//             title: 'Connect Anywhere',
//             description: 'Stay connected with friends, family and colleagues from anywhere.'
//         },
//         {
//             icon: '⚡',
//             title: 'Easy to Use',
//             description: 'Create or join meetings quickly with a simple and friendly interface.'
//         },
//         {
//             icon: '👥',
//             title: 'Group Meetings',
//             description: 'Bring everyone together and enjoy conversations with multiple people.'
//         }
//     ];

//     return (

//         <div className="landingPageContainer">

//             {/* NAVIGATION */}

//             <nav>

//                 <div className="navHeader">
//                     <h2>
//                         Apna Video Call<span>.</span>
//                     </h2>
//                 </div>

//                 <div className="navlist">

//                     <p onClick={() => navigate('/aljk23')}>
//                         Join as Guest
//                     </p>

//                     <p onClick={openRegister}>
//                         Register
//                     </p>

//                     <p onClick={openLogin}>
//                         Login
//                     </p>

//                 </div>

//             </nav>


//             {/* HERO SECTION */}

//             <section className="landingMainContainer">

//                 <div className="heroContent">

//                     <div className="heroBadge">
//                         <span className="statusDot"></span>
//                         Simple. Secure. Connected.
//                     </div>

//                     <h1>
//                         Connect with your
//                         <span> loved Ones.</span>
//                     </h1>

//                     <p>
//                         Distance should never be a barrier to meaningful
//                         conversations. Experience seamless video calling
//                         and stay closer to the people who matter.
//                     </p>

//                     <div className="heroButtons">

//                         <button
//                             onClick={openLogin}
//                             className="primaryButton"
//                         >
//                             Get Started <span>→</span>
//                         </button>

//                         <Link to="/aljk23" className="secondaryButton">
//                             Join as Guest
//                         </Link>

//                     </div>

//                     <div className="heroNote">
//                         ✨ Bring people closer, one call at a time.
//                     </div>

//                 </div>


//                 {/* HERO VISUAL */}

//                 <div className="heroVisual">

//                     <div className="heroGlow"></div>

//                     <img
//                         src="/mobile.png"
//                         alt="Video calling illustration"
//                     />


//                     {/* CONNECTION CARD */}

//                     <div className="floatingCard">

//                         <div className="connectionIcon">

//                             <span className="onlineDot"></span>

//                             <span className="connectionSymbol">
//                                 ✓✓
//                             </span>

//                         </div>

//                         <div className="connectionText">

//                             <h4>You're connected!</h4>

//                             <p>
//                                 Making moments together ❤️
//                             </p>

//                         </div>

//                         <div className="connectionBadge">
//                             LIVE
//                         </div>

//                         <div className="connectionSecure">

//                             <span className="secureIcon">
//                                 🔒
//                             </span>

//                             <div className="secureText">

//                                 <h5>PRIVATE & SECURE</h5>

//                                 <p>Your call is protected</p>

//                             </div>

//                         </div>

//                         <div className="connectionQuality">

//                             <div className="signalBars">

//                                 <span></span>
//                                 <span></span>
//                                 <span></span>
//                                 <span></span>

//                             </div>

//                             <div className="qualityText">

//                                 <h5>HD QUALITY</h5>

//                                 <p>Excellent connection</p>

//                             </div>

//                         </div>

//                     </div>


//                     {/* DECORATIVE CARD */}

//                     <div className="rightSideCard">

//                         <span>💬</span>

//                         <p>
//                             Every call brings us closer ❤️
//                         </p>

//                     </div>

//                 </div>

//             </section>


//             {/* FEATURES SECTION */}

//             <section className="featuresSection">

//                 <div className="sectionHeading">

//                     <span>OUR FEATURES</span>

//                     <h2>
//                         Everything you need to stay connected.
//                     </h2>

//                     <p>
//                         Powerful features designed to make every conversation
//                         feel closer and more meaningful.
//                     </p>

//                 </div>


//                 <div className="featuresGrid">

//                     {features.map((feature, index) => (

//                         <div className="featureCard" key={index}>

//                             <div className="featureIcon">
//                                 {feature.icon}
//                             </div>

//                             <h3>
//                                 {feature.title}
//                             </h3>

//                             <p>
//                                 {feature.description}
//                             </p>

//                             <div className="featureArrow">
//                                 ↗
//                             </div>

//                         </div>

//                     ))}

//                 </div>

//             </section>


//             {/* WHY CHOOSE US */}

//             <section className="whySection">

//                 <div className="whyContent">

//                     <div className="whyBadge">
//                         <span className="statusDot"></span>
//                         WHY APNA VIDEO CALL?
//                     </div>

//                     <h2>
//                         More than just a
//                         <span> video call.</span>
//                     </h2>

//                     <p>
//                         We believe technology should bring people closer.
//                         Enjoy meaningful conversations with the people
//                         who matter, anytime and anywhere.
//                     </p>

//                     <button
//                         onClick={openLogin}
//                         className="primaryButton"
//                     >
//                         Start Connecting <span>→</span>
//                     </button>

//                     <div className="whyTrustText">
//                         ❤️ Made for meaningful connections
//                     </div>

//                 </div>


//                 <div className="whyStats">

//                     <div className="statCard">

//                         <div className="statIcon">✨</div>

//                         <div>
//                             <h3>01</h3>
//                             <p>Simple Experience</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>


//                     <div className="statCard">

//                         <div className="statIcon">⚡</div>

//                         <div>
//                             <h3>02</h3>
//                             <p>Real-time Communication</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>


//                     <div className="statCard">

//                         <div className="statIcon">🌍</div>

//                         <div>
//                             <h3>03</h3>
//                             <p>Connect From Anywhere</p>
//                         </div>

//                         <span className="statArrow">↗</span>

//                     </div>

//                 </div>

//             </section>


//             {/* CTA SECTION */}

//             <section className="ctaSection">

//                 <div className="ctaGlow"></div>

//                 <div className="ctaContent">

//                     <div className="ctaIcon">
//                         💬
//                     </div>

//                     <span className="ctaTag">
//                         YOUR NEXT CONVERSATION STARTS HERE
//                     </span>

//                     <h2>
//                         Ready to <span>connect?</span>
//                     </h2>

//                     <p>
//                         Distance means nothing when someone means everything.
//                         Start your video call today!
//                     </p>

//                     <button
//                         onClick={openLogin}
//                         className="ctaButton"
//                     >
//                         Get Started Now <span>→</span>
//                     </button>

//                     <div className="ctaNote">
//                         <span className="statusDot"></span>
//                         Simple • Secure • Connected
//                     </div>

//                 </div>

//             </section>


//             {/* FOOTER */}

//             <footer className="landingFooter">

//                 <div className="footerMain">


//                     <div className="footerBrand">

//                         <h2>
//                             Apna Video Call<span>.</span>
//                         </h2>

//                         <p>
//                             Bringing people closer, wherever they are.
//                             Making every conversation meaningful.
//                         </p>

//                         <div className="footerSocial">
//                             <span>❤️</span>
//                             <span>🌍</span>
//                             <span>💬</span>
//                         </div>

//                     </div>


//                     <div className="footerLinks">

//                         <h3>Quick Links</h3>

//                         <Link to="/">Home</Link>

//                         <button
//                             onClick={openRegister}
//                         >
//                             Register
//                         </button>

//                         <button
//                             onClick={openLogin}
//                         >
//                             Login
//                         </button>

//                         <Link to="/aljk23">Join as Guest</Link>

//                     </div>


//                     <div className="footerContact">

//                         <h3>Stay Connected</h3>

//                         <p>
//                             Every call brings people closer.
//                         </p>

//                         <button
//                             onClick={openLogin}
//                             className="footerStartButton"
//                         >
//                             Start a Call →
//                         </button>

//                     </div>

//                 </div>


//                 <div className="footerBottom">

//                     <p>
//                         © 2026 Apna Video Call. All rights reserved.
//                     </p>

//                     <p>
//                         Made with ❤️ for better connections.
//                     </p>

//                 </div>

//             </footer>

//         </div>

//     );

// }


import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

export default function LandingPage() {

    const navigate = useNavigate();

    // LOGIN NAVIGATION
    const openLogin = () => {
        navigate('/auth', {
            state: { mode: 'login' }
        });
    };

    // REGISTER NAVIGATION
    const openRegister = () => {
        navigate('/auth', {
            state: { mode: 'signup' }
        });
    };

    // GUEST NAVIGATION
    const openGuest = () => {
        navigate('/auth', {
            state: { mode: 'guest' }
        });
    };


    const features = [
        {
            icon: '🎥',
            title: 'HD Video Calls',
            description: 'Enjoy crystal-clear video and audio for a better communication experience.'
        },
        {
            icon: '🔒',
            title: 'Secure Meetings',
            description: 'Connect with your loved ones through private and secure meetings.'
        },
        {
            icon: '💬',
            title: 'Live Chat',
            description: 'Share messages instantly while enjoying your video conversations.'
        },
        {
            icon: '🌍',
            title: 'Connect Anywhere',
            description: 'Stay connected with friends, family and colleagues from anywhere.'
        },
        {
            icon: '⚡',
            title: 'Easy to Use',
            description: 'Create or join meetings quickly with a simple and friendly interface.'
        },
        {
            icon: '👥',
            title: 'Group Meetings',
            description: 'Bring everyone together and enjoy conversations with multiple people.'
        }
    ];


    return (

        <div className="landingPageContainer">

            {/* NAVIGATION */}

            <nav>

                <div className="navHeader">

                    <h2>
                        Apna Video Call<span>.</span>
                    </h2>

                </div>


                <div className="navlist">

                    <p onClick={openGuest}>
                        Join as Guest
                    </p>

                    <p onClick={openRegister}>
                        Register
                    </p>

                    <p onClick={openLogin}>
                        Login
                    </p>

                </div>

            </nav>


            {/* HERO SECTION */}

            <section className="landingMainContainer">

                <div className="heroContent">

                    <div className="heroBadge">

                        <span className="statusDot"></span>

                        Simple. Secure. Connected.

                    </div>


                    <h1>

                        Connect with your

                        <span> loved Ones.</span>

                    </h1>


                    <p>

                        Distance should never be a barrier to meaningful
                        conversations. Experience seamless video calling
                        and stay closer to the people who matter.

                    </p>


                    <div className="heroButtons">

                        <button
                            onClick={openLogin}
                            className="primaryButton"
                        >

                            Get Started <span>→</span>

                        </button>


                        <button
                            onClick={openGuest}
                            className="secondaryButton"
                        >

                            Join as Guest

                        </button>

                    </div>


                    <div className="heroNote">

                        ✨ Bring people closer, one call at a time.

                    </div>

                </div>


                {/* HERO VISUAL */}

                <div className="heroVisual">

                    <div className="heroGlow"></div>

                    <img
                        src="/mobile.png"
                        alt="Video calling illustration"
                    />


                    {/* CONNECTION CARD */}

                    <div className="floatingCard">

                        <div className="connectionIcon">

                            <span className="onlineDot"></span>

                            <span className="connectionSymbol">
                                ✓✓
                            </span>

                        </div>


                        <div className="connectionText">

                            <h4>You're connected!</h4>

                            <p>
                                Making moments together ❤️
                            </p>

                        </div>


                        <div className="connectionBadge">
                            LIVE
                        </div>


                        <div className="connectionSecure">

                            <span className="secureIcon">
                                🔒
                            </span>

                            <div className="secureText">

                                <h5>PRIVATE & SECURE</h5>

                                <p>Your call is protected</p>

                            </div>

                        </div>


                        <div className="connectionQuality">

                            <div className="signalBars">

                                <span></span>
                                <span></span>
                                <span></span>
                                <span></span>

                            </div>

                            <div className="qualityText">

                                <h5>HD QUALITY</h5>

                                <p>Excellent connection</p>

                            </div>

                        </div>

                    </div>


                    {/* DECORATIVE CARD */}

                    <div className="rightSideCard">

                        <span>💬</span>

                        <p>
                            Every call brings us closer ❤️
                        </p>

                    </div>

                </div>

            </section>


            {/* FEATURES SECTION */}

            <section className="featuresSection">

                <div className="sectionHeading">

                    <span>OUR FEATURES</span>

                    <h2>
                        Everything you need to stay connected.
                    </h2>

                    <p>
                        Powerful features designed to make every conversation
                        feel closer and more meaningful.
                    </p>

                </div>


                <div className="featuresGrid">

                    {features.map((feature, index) => (

                        <div className="featureCard" key={index}>

                            <div className="featureIcon">
                                {feature.icon}
                            </div>

                            <h3>
                                {feature.title}
                            </h3>

                            <p>
                                {feature.description}
                            </p>

                            <div className="featureArrow">
                                ↗
                            </div>

                        </div>

                    ))}

                </div>

            </section>


            {/* WHY CHOOSE US */}

            <section className="whySection">

                <div className="whyContent">

                    <div className="whyBadge">

                        <span className="statusDot"></span>

                        WHY APNA VIDEO CALL?

                    </div>


                    <h2>

                        More than just a

                        <span> video call.</span>

                    </h2>


                    <p>

                        We believe technology should bring people closer.
                        Enjoy meaningful conversations with the people
                        who matter, anytime and anywhere.

                    </p>


                    <button
                        onClick={openLogin}
                        className="primaryButton"
                    >

                        Start Connecting <span>→</span>

                    </button>


                    <div className="whyTrustText">

                        ❤️ Made for meaningful connections

                    </div>

                </div>


                <div className="whyStats">

                    <div className="statCard">

                        <div className="statIcon">✨</div>

                        <div>
                            <h3>01</h3>
                            <p>Simple Experience</p>
                        </div>

                        <span className="statArrow">↗</span>

                    </div>


                    <div className="statCard">

                        <div className="statIcon">⚡</div>

                        <div>
                            <h3>02</h3>
                            <p>Real-time Communication</p>
                        </div>

                        <span className="statArrow">↗</span>

                    </div>


                    <div className="statCard">

                        <div className="statIcon">🌍</div>

                        <div>
                            <h3>03</h3>
                            <p>Connect From Anywhere</p>
                        </div>

                        <span className="statArrow">↗</span>

                    </div>

                </div>

            </section>


            {/* CTA SECTION */}

            <section className="ctaSection">

                <div className="ctaGlow"></div>

                <div className="ctaContent">

                    <div className="ctaIcon">
                        💬
                    </div>

                    <span className="ctaTag">
                        YOUR NEXT CONVERSATION STARTS HERE
                    </span>

                    <h2>
                        Ready to <span>connect?</span>
                    </h2>

                    <p>

                        Distance means nothing when someone means everything.
                        Start your video call today!

                    </p>


                    <button
                        onClick={openLogin}
                        className="ctaButton"
                    >

                        Get Started Now <span>→</span>

                    </button>


                    <div className="ctaNote">

                        <span className="statusDot"></span>

                        Simple • Secure • Connected

                    </div>

                </div>

            </section>


            {/* FOOTER */}

            <footer className="landingFooter">

                <div className="footerMain">


                    <div className="footerBrand">

                        <h2>
                            Apna Video Call<span>.</span>
                        </h2>

                        <p>

                            Bringing people closer, wherever they are.
                            Making every conversation meaningful.

                        </p>


                        <div className="footerSocial">

                            <span>❤️</span>
                            <span>🌍</span>
                            <span>💬</span>

                        </div>

                    </div>


                    <div className="footerLinks">

                        <h3>Quick Links</h3>

                        <Link to="/">Home</Link>

                        <button onClick={openRegister}>
                            Register
                        </button>

                        <button onClick={openLogin}>
                            Login
                        </button>

                        <button onClick={openGuest}>
                            Join as Guest
                        </button>

                    </div>


                    <div className="footerContact">

                        <h3>Stay Connected</h3>

                        <p>
                            Every call brings people closer.
                        </p>

                        <button
                            onClick={openLogin}
                            className="footerStartButton"
                        >

                            Start a Call →

                        </button>

                    </div>

                </div>


                <div className="footerBottom">

                    <p>
                        © 2026 Apna Video Call. All rights reserved.
                    </p>

                    <p>
                        Made with ❤️ for better connections.
                    </p>

                </div>

            </footer>

        </div>

    );

}