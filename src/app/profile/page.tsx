'use client';

import { useState } from 'react';
import Container from '@/components/ui/Container';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const PROFILE = {
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  phone: '+1 555 0100',
  joinDate: '2025-03-12',
  avatarInitials: 'JD',
};

const TABS = ['Profile', 'Security', 'Preferences', 'Notifications'] as const;
type Tab = (typeof TABS)[number];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>('Profile');
  const [editing, setEditing] = useState(false);

  return (
    <div className="section">
      <Container size="lg">
        <h1 className="text-3xl font-bold text-foreground mb-8">My Profile</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="text-center mb-4">
              <CardContent>
                <div className="h-20 w-20 rounded-full bg-hero-gradient flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {PROFILE.avatarInitials}
                </div>
                <p className="font-semibold text-foreground">{PROFILE.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{PROFILE.email}</p>
                <Badge variant="success" className="mt-3">Verified</Badge>
              </CardContent>
            </Card>

            {/* Tab list */}
            <nav aria-label="Profile tabs">
              <ul className="space-y-1">
                {TABS.map((tab) => (
                  <li key={tab}>
                    <button
                      id={`tab-${tab.toLowerCase()}`}
                      onClick={() => setActiveTab(tab)}
                      className={[
                        'w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all',
                        activeTab === tab
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                      ].join(' ')}
                    >
                      {tab}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            <Card>
              <CardContent>
                <div className="flex items-center justify-between mb-6">
                  <CardTitle>{activeTab}</CardTitle>
                  {activeTab === 'Profile' && (
                    <Button
                      size="sm"
                      variant={editing ? 'outline' : 'primary'}
                      onClick={() => setEditing((e) => !e)}
                    >
                      {editing ? 'Cancel' : 'Edit Profile'}
                    </Button>
                  )}
                </div>

                {activeTab === 'Profile' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-fade-in">
                    {[
                      { id: 'full-name', label: 'Full Name', value: PROFILE.name },
                      { id: 'email-field', label: 'Email', value: PROFILE.email },
                      { id: 'phone-field', label: 'Phone', value: PROFILE.phone },
                      { id: 'member-since', label: 'Member Since', value: new Date(PROFILE.joinDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) },
                    ].map(({ id, label, value }) => (
                      <div key={id}>
                        <label htmlFor={id} className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                          {label}
                        </label>
                        {editing && id !== 'member-since' ? (
                          <input
                            id={id}
                            defaultValue={value}
                            className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                          />
                        ) : (
                          <p id={id} className="text-sm font-medium text-foreground py-2.5">{value}</p>
                        )}
                      </div>
                    ))}
                    {editing && (
                      <div className="sm:col-span-2 flex justify-end">
                        <Button onClick={() => setEditing(false)}>Save Changes</Button>
                      </div>
                    )}
                  </div>
                )}

                {activeTab !== 'Profile' && (
                  <div className="flex flex-col items-center justify-center py-16 gap-4 animate-fade-in text-center">
                    <span className="text-5xl">🚧</span>
                    <p className="text-muted-foreground">
                      {activeTab} settings coming in a future phase.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
