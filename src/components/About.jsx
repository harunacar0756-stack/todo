import React, { useEffect } from "react";
import "./About.css";

function About() {
  useEffect(() => {
    const elements = document.querySelectorAll(".about-section, .skills-list li");
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add("visible");
      }, index * 300);
    });
   }, []);
 
   return (
     <div className="about-container">
       <div className="about-header">
         <h1>Proje Hakkında</h1>
         <p>Bu projenin arkasındaki vizyonu ve teknolojiyi tanıyın.</p>
       </div>
 
       <div className="about-content">
         <div className="about-section">
           <img src="/images/developer.jpg" alt="Geliştirici Harun" className="about-image" />
           <div className="about-text">
             <h2>Merhaba, ben Harun! </h2>
             <p>
               Teknolojiye ve tasarıma tutkuyla bağlı bir yazılım geliştiriciyim. Kullanıcı dostu, estetik ve işlevsel web uygulamaları oluşturmaktan büyük keyif alıyorum. Bu proje, React ve modern web teknolojileri konusundaki yeteneklerimi sergilemek ve bilgilerimi paylaşmak için oluşturduğum kişisel bir çalışmadır.
             </p>
           </div>
         </div>
 
         <div className="about-section">
           <div className="about-text">
             <h3>Misyonumuz ve Vizyonumuz</h3>
             <p>
                Bu web sitesi, bilgisayar, yazılım ve tasarım gibi temel teknoloji konularında sade ve anlaşılır içerikler sunmayı amaçlamaktadır. Misyonumuz, karmaşık teknik konuları herkesin anlayabileceği bir dille sunarak teknoloji okuryazarlığını artırmaktır. Vizyonumuz ise bu platformu, öğrenmeye hevesli herkes için güvenilir bir başvuru kaynağı haline getirmektir.
             </p>
             <h3>Kullanılan Teknolojiler</h3>
             <ul className="skills-list">
               <li>React & JSX</li>
               <li>JavaScript (ES6+)</li>
               <li>HTML5 & CSS3</li>
               <li>Responsive (Duyarlı) Tasarım</li>
               <li>React Router</li>
               <li>Git & GitHub</li>
             </ul>
           </div>
         </div>
       </div>
     </div>
   );
 }
export default About;