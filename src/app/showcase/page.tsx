'use client';

import { useState } from 'react';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { Textarea } from '@/components/atoms/Textarea';
import { Badge } from '@/components/atoms/Badge';
import { Label } from '@/components/atoms/Label';
import { Avatar } from '@/components/atoms/Avatar';
import { FormGroup } from '@/components/molecules/FormGroup';
import { InfoCard } from '@/components/molecules/InfoCard';
import { DateRangeInput } from '@/components/molecules/DateRangeInput';
import { UserNameInput } from '@/components/molecules/UserNameInput';
import { AvatarSelect } from '@/components/molecules/AvatarSelect';
import { Navbar } from '@/components/organisms/Navbar';
import { Card, CardSection, CardSectionLabel } from '@/components/organisms/Card';
import { Calendar } from '@/components/organisms/Calendar';
import { EventFormLayout } from '@/components/templates/EventFormLayout';

const avatarOptions = [
  { id: '1', initials: 'AB', label: 'Alice' },
  { id: '2', initials: 'CD', label: 'Bob' },
  { id: '3', initials: 'EF', label: 'Carol' },
  { id: '4', initials: 'GH', label: 'Dave' },
];

export default function ShowcasePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState('1');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Showcase', href: '/showcase' },
  ];

  return (
    <div className={darkMode ? 'dark' : ''}>
      <Navbar
        brand="Design System"
        links={navLinks}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      <main className="bg-background min-h-screen px-8 py-8">
        <div className="max-w-5xl mx-auto flex flex-col gap-16">

          {/* ===== TYPOGRAPHY ===== */}
          <section>
            <h1 className="font-headline text-display font-bold text-text-primary">Typography</h1>
            <div className="flex flex-col gap-4 mt-6">
              <p className="font-headline text-display font-bold text-text-primary">Display — 52px</p>
              <p className="font-headline text-h1 font-bold text-text-primary">H1 — Page Heading 36px</p>
              <p className="font-headline text-h2 font-normal text-text-primary">H2 — Section Heading 24px</p>
              <p className="font-headline text-h3 font-normal text-text-primary">H3 — Subheading 18px</p>
              <p className="font-body text-body text-text-primary">Body — 16px. The quick brown fox jumps over the lazy dog.</p>
              <p className="font-body text-ui text-text-primary">UI — 12px label and button text.</p>
              <p className="font-body text-caption text-text-secondary">Caption — 10px helper and placeholder text.</p>
              <p className="font-body text-ui-strong font-medium text-text-primary">UI Strong — 12px emphasis text.</p>
            </div>
          </section>

          {/* ===== COLORS ===== */}
          <section>
            <h2 className="font-headline text-h2 font-bold text-text-primary mb-6">Colors</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'Purple Dark', cls: 'bg-brand-purple-dark text-text-on-brand' },
                { name: 'Purple Mid', cls: 'bg-brand-purple-mid text-text-on-brand' },
                { name: 'Magenta', cls: 'bg-brand-magenta text-text-on-brand' },
                { name: 'Pink Light', cls: 'bg-brand-pink-light text-text-primary' },
                { name: 'Pink Muted', cls: 'bg-brand-pink-muted text-text-primary' },
                { name: 'Surface', cls: 'bg-surface text-text-primary border border-border' },
                { name: 'Background', cls: 'bg-background text-text-primary border border-border' },
                { name: 'Border', cls: 'bg-border text-text-primary' },
              ].map((swatch) => (
                <div key={swatch.name} className={`${swatch.cls} rounded-md p-4 font-body text-ui text-center`}>
                  {swatch.name}
                </div>
              ))}
            </div>
          </section>

          {/* ===== BUTTONS ===== */}
          <section>
            <h2 className="font-headline text-h2 font-bold text-text-primary mb-6">Buttons</h2>
            <Card>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary" size="sm">Small</Button>
                <Button variant="primary" size="md">Medium</Button>
                <Button variant="primary" size="lg">Large</Button>
                <Button variant="secondary" size="md">Secondary</Button>
                <Button variant="ghost" size="md">Ghost</Button>
                <Button variant="primary" size="md" arrow>With Arrow</Button>
                <Button variant="primary" size="md" disabled>Disabled</Button>
              </div>
            </Card>
          </section>

          {/* ===== INPUTS ===== */}
          <section>
            <h2 className="font-headline text-h2 font-bold text-text-primary mb-6">Inputs</h2>
            <Card>
              <div className="flex flex-col gap-6">
                <Input label="Email Address" placeholder="you@example.com" />
                <Input label="With Error" placeholder="Invalid input" error="This field is required" />
                <Input label="Disabled" placeholder="Cannot edit" disabled />
                <Textarea label="Description" placeholder="Tell us about yourself..." />
                <Textarea label="With Error" placeholder="Too long" error="Maximum 200 characters" />
                <DateRangeInput startLabel="Start" endLabel="End" />
                <UserNameInput avatarInitials="JD" />
              </div>
            </Card>
          </section>

          {/* ===== BADGES ===== */}
          <section>
            <h2 className="font-headline text-h2 font-bold text-text-primary mb-6">Badges</h2>
            <Card>
              <div className="flex flex-wrap gap-4 items-center">
                <Badge variant="optional">Optional</Badge>
                <Badge variant="info">Info</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="error">Error</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="optional" size="md">Optional (md)</Badge>
              </div>
            </Card>
          </section>

          {/* ===== AVATARS ===== */}
          <section>
            <h2 className="font-headline text-h2 font-bold text-text-primary mb-6">Avatars</h2>
            <Card>
              <div className="flex flex-col gap-6">
                <div className="flex gap-4 items-end">
                  <Avatar size="sm" initials="SM" />
                  <Avatar size="md" initials="MD" />
                  <Avatar size="lg" initials="LG" />
                  <Avatar size="md" src="https://i.pravatar.cc/150?img=32" alt="User" />
                </div>
                <div>
                  <Label>Select an avatar</Label>
                  <div className="mt-2">
                    <AvatarSelect
                      options={avatarOptions}
                      selectedId={selectedAvatar}
                      onSelect={setSelectedAvatar}
                    />
                  </div>
                </div>
              </div>
            </Card>
          </section>

          {/* ===== FORM GROUP ===== */}
          <section>
            <h2 className="font-headline text-h2 font-bold text-text-primary mb-6">Form Groups</h2>
            <Card>
              <div className="flex flex-col gap-6">
                <FormGroup label="Required Field" />
                <FormGroup label="Optional Field" optional />
                <FormGroup label="With Error" error="This field is required" />
              </div>
            </Card>
          </section>

          {/* ===== INFO CARDS ===== */}
          <section>
            <h2 className="font-headline text-h2 font-bold text-text-primary mb-6">Info Cards</h2>
            <div className="flex gap-3 flex-wrap">
              <InfoCard label="Upcoming" date="Jan 15" subValue="2 events" />
              <InfoCard label="Next" date="Feb 28" subValue="1 event" />
              <InfoCard label="Past" date="Dec 3" />
            </div>
          </section>

          {/* ===== CALENDAR ===== */}
          <section>
            <h2 className="font-headline text-h2 font-bold text-text-primary mb-6">Calendar</h2>
            <div className="flex flex-col gap-8">
              <div>
                <Label>Single Month</Label>
                <div className="mt-2" />
                <Calendar initialMonth={new Date(2024, 5, 1)} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
              </div>
              <div>
                <Label>Two-Up Layout</Label>
                <div className="mt-2" />
                <Calendar initialMonth={new Date(2024, 5, 1)} twoUp selectedDate={selectedDate} onSelectDate={setSelectedDate} />
              </div>
            </div>
          </section>

          {/* ===== FULL CARD WITH SECTIONS ===== */}
          <section>
            <h2 className="font-headline text-h2 font-bold text-text-primary mb-6">Full Card Example</h2>
            <Card
              footer={
                <>
                  <span className="font-body text-ui text-text-secondary">All fields required</span>
                  <Button arrow>Continue</Button>
                </>
              }
            >
              <CardSection>
                <CardSectionLabel>Event Creation</CardSectionLabel>
                <h3 className="font-headline text-h3 font-bold text-text-primary mt-2">Create an Availability Check</h3>
                <p className="font-body text-ui text-text-secondary mt-1">Set up your event and invite participants.</p>
              </CardSection>
              <CardSection>
                <CardSectionLabel>Details</CardSectionLabel>
                <div className="flex flex-col gap-4 mt-4">
                  <Input label="What are you scheduling?" placeholder="Event name" />
                  <Textarea label="Description" placeholder="Tell participants about this event" />
                </div>
              </CardSection>
              <CardSection>
                <CardSectionLabel>Date Range</CardSectionLabel>
                <div className="mt-4">
                  <DateRangeInput />
                </div>
              </CardSection>
              <CardSection>
                <CardSectionLabel>Participants</CardSectionLabel>
                <div className="mt-4">
                  <UserNameInput avatarInitials="JD" />
                </div>
              </CardSection>
            </Card>
          </section>

          {/* ===== EVENT FORM LAYOUT ===== */}
          <section>
            <h2 className="font-headline text-h2 font-bold text-text-primary mb-6">Event Form Layout (Template)</h2>
            <div className="rounded-lg overflow-hidden border border-border">
              <EventFormLayout>
                <Card
                  footer={
                    <>
                      <span className="font-body text-ui text-text-secondary">All fields required</span>
                      <Button arrow>Create Event</Button>
                    </>
                  }
                >
                  <CardSection>
                    <CardSectionLabel>Event Creation</CardSectionLabel>
                    <h3 className="font-headline text-h3 font-bold text-text-primary mt-2">Schedule a Meeting</h3>
                    <p className="font-body text-ui text-text-secondary mt-1">Fill out the details below.</p>
                  </CardSection>
                  <CardSection>
                    <Input label="Meeting name" placeholder="e.g. Weekly Sync" />
                  </CardSection>
                </Card>
              </EventFormLayout>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}