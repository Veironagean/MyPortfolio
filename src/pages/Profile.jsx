import React from "react";
import profilePic from "../assets/profile.jpg";

function Profile() {
    return (
        <section className="profile-section">
            <div className="profile-container">
                <img src={profilePic} alt="Veirona Mae Gean" className="profile-img" />
                <div className="profile-text">
                    <h1>Hi! I’m Veirona Mae Gean</h1>
                    <p>
                        I’m a friendly, motivated, and hardworking individual who enjoys exploring
                        new experiences that help me grow, both personally and academically.
                    </p>
                    <p>
                        I value respect, honesty, and teamwork, and I always try to give my best in
                        everything I do. In my free time, I like spending time with my family and
                        doing activities that make me happy and creative.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Profile;
