import React from "react";
import {AboutSection} from "../components/AboutSection";
import {CinematicAudience} from "../components/CinematicAudience";
import {CommunitySection} from "../components/CommunitySection";
import {ContactSection} from "../components/ContactSection";
import {CultureSection} from "../components/CultureSection";
import {EventsSection} from "../components/EventsSection";
import {HeroSection} from "../components/HeroSection";
import {JourneyTimeline} from "../components/JourneyTimeline";
import {LeadershipSection} from "../components/LeadershipSection";
import {MeetingsSection} from "../components/MeetingsSection";
import {MobileHome} from "../components/mobile/MobileHome";
import {PhotoGallery} from "../components/PhotoGallery";
import {SocialConnectSection} from "../components/SocialConnectSection";
import {useDeviceLayout} from "../hooks/useDeviceLayout";

export const Home: React.FC = () => {
  const {isMobile} = useDeviceLayout();

  if (isMobile) {
    return <MobileHome />;
  }

  return (
    <main id="main-content" className="relative z-10 bg-transparent">
      {/* 01 — Current Slide Cinematic Hero */}
      <HeroSection />

      {/* 02 — Introduction and Biography */}
      <AboutSection />

      {/* 03 — Leadership and Responsibilities */}
      <LeadershipSection />

      {/* 04 — Public Addresses */}
      <CinematicAudience />

      {/* 05 — Community Engagement */}
      <CommunitySection />

      {/* 06 — Public Service & Journey Timeline */}
      <JourneyTimeline />

      {/* 07 — Meetings and Public Engagements */}
      <MeetingsSection />

      {/* 08 — Culture and Traditions */}
      <CultureSection />

      {/* 09 — Events and Activities */}
      <EventsSection />

      {/* 10 — Interactive Photo Gallery */}
      <PhotoGallery limit={0} />

      {/* 11 — Social Media and Digital Presence */}
      <SocialConnectSection />

      {/* 12 — Contact and Office Location */}
      <ContactSection />
    </main>
  );
};

export default Home;
