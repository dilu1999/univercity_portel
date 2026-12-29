"use client";

import { useEffect, useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Lightbulb,
  Pencil,
  Plus,
  Share2,
  Star,
  Trash2,
} from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  FormField,
  Input,
  Modal,
  Select,
  Textarea,
} from "@/src/shared/components";

export interface ProfileSkill {
  id: string;
  name: string;
  rating: 1 | 2 | 3;
}

export interface ProfileProject {
  id: string;
  title: string;
  date: string;
  subtitle: string;
  linkUrl: string;
  description: string;
}

export interface ProfileExperience {
  id: string;
  title: string;
  organization: string;
  type: string;
  dateRange: string;
  description: string;
  skills: string[];
}

export interface ProfileEducation {
  university: string;
  graduationDate: string;
  degree: string;
  gpa: string;
  description: string;
  skills: string[];
}

export interface FullStudentProfile {
  fullName: string;
  location: string;
  timezone: string;
  email: string;
  studentNumber: string;
  about: string;
  skills: ProfileSkill[];
  interests: string[];
  projects: ProfileProject[];
  experiences: ProfileExperience[];
  education: ProfileEducation;
}

const STORAGE_KEY = "utc_student_full_profile_v2";

const DEFAULT_PROFILE: FullStudentProfile = {
  fullName: "Liam Carter",
  location: "United States",
  timezone: "America/New_York (EST)",
  email: "liam.carter@uc.example.edu",
  studentNumber: "UC-2023-0412",
  about:
    "I'm a Computer Science student at the University of Cincinnati with backend and full-stack experience, and a strong interest in applying machine learning and clean SaaS architecture to real-world problems. I'm seeking internship or research opportunities to grow my technical skills and collaborate with a team.",
  skills: [
    { id: "sk-1", name: "TypeScript", rating: 3 },
    { id: "sk-2", name: "Next.js & React", rating: 3 },
    { id: "sk-3", name: "Python & FastAPI", rating: 2 },
    { id: "sk-4", name: "PostgreSQL", rating: 2 },
    { id: "sk-5", name: "Leadership / Management skills", rating: 3 },
  ],
  interests: [
    "Back End Software Development",
    "Data Science Support",
    "UX/UI Design",
  ],
  projects: [
    {
      id: "prj-1",
      title: "University Talent Connect Portal",
      date: "Dec 2026",
      subtitle: "Next.js · TypeScript · Tailwind · Zustand",
      linkUrl: "https://github.com/example/utc-portal",
      description:
        "Built a GDPR-first multi-portal SaaS dashboard connecting US and New Zealand universities, students, and employers with explicit consent controls, role-based views, and reusable entity modules.",
    },
    {
      id: "prj-2",
      title: "Campus Placement Analytics API",
      date: "Sep 2026",
      subtitle: "Python · FastAPI · PostgreSQL · Docker",
      linkUrl: "https://github.com/example/placement-api",
      description:
        "Designed a REST API to track student verification status, recruitment stages, and skill matching scores with automated OpenAPI documentation and tenant isolation.",
    },
  ],
  experiences: [
    {
      id: "exp-1",
      title: "Software Engineering Intern",
      organization: "NovaSoft Labs (Seattle, USA)",
      type: "Internship",
      dateRange: "May 2026 - Present",
      description:
        "Developed reusable React & Next.js dashboard components, implemented form validation with Zod and React Hook Form, and collaborated with backend engineers on REST integrations.",
      skills: ["TypeScript", "Next.js", "Tailwind CSS", "Git"],
    },
    {
      id: "exp-2",
      title: "Peer Programming Mentor",
      organization: "University of Cincinnati",
      type: "Part-time",
      dateRange: "Jan 2026 - Apr 2026",
      description:
        "Mentored first-year computing undergraduates in data structures, debugging, and collaborative Git workflows during weekly lab sessions.",
      skills: ["Communication", "Leadership / Management skills", "Problem Solving"],
    },
    {
      id: "exp-3",
      title: "Hackathon Backend Developer",
      organization: "Revolution UC 2026 Group Project",
      type: "Academic project",
      dateRange: "Mar 2026",
      description:
        "Built the backend API and PostgreSQL schema for a student career matching prototype within 24 hours, winning top 5 finalist recognition.",
      skills: ["Python", "FastAPI", "PostgreSQL"],
    },
  ],
  education: {
    university: "University of Cincinnati",
    graduationDate: "Graduation May 2027",
    degree: "BSc (Hons) Computer Science",
    gpa: "3.78 / 4.00",
    description:
      "Computer Science undergraduate seeking internship opportunities where I can apply machine learning and software development to real-world problems. Through core coursework in Data Structures, Computer Systems, and Cloud Engineering, I have built strong foundations in TypeScript, Python, C++, and PostgreSQL.",
    skills: ["COMPUTER SCIENCE", "TypeScript", "Python", "Git"],
  },
};

function readProfile(): FullStudentProfile {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROFILE));
      return DEFAULT_PROFILE;
    }
    return { ...DEFAULT_PROFILE, ...(JSON.parse(raw) as Partial<FullStudentProfile>) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function saveProfile(profile: FullStudentProfile) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

type ActiveModal =
  | null
  | "header"
  | "about"
  | "skills"
  | "interests"
  | "project"
  | "experience"
  | "education";

export function StudentFullProfileView() {
  const [profile, setProfile] = useState<FullStudentProfile>(DEFAULT_PROFILE);
  const [loaded, setLoaded] = useState(false);
  const [modal, setModal] = useState<ActiveModal>(null);
  const [editingProject, setEditingProject] = useState<ProfileProject | null>(null);
  const [editingExp, setEditingExp] = useState<ProfileExperience | null>(null);
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});
  const [showAllExp, setShowAllExp] = useState(false);
  const [showFullEdu, setShowFullEdu] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve(readProfile()).then((data) => {
      if (!cancelled) {
        setProfile(data);
        setLoaded(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  function commit(next: FullStudentProfile, msg = "Profile saved locally.") {
    setProfile(next);
    saveProfile(next);
    setNotice(msg);
    setModal(null);
    setEditingProject(null);
    setEditingExp(null);
  }

  function handleShare() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(window.location.href);
    }
    setNotice("Profile link copied to clipboard.");
  }

  const visibleExperiences = showAllExp
    ? profile.experiences
    : profile.experiences.slice(0, 2);

  if (!loaded) {
    return <div className="h-64 animate-pulse rounded-lg bg-muted" />;
  }

  return (
    <div className="space-y-5">
      {notice ? (
        <div className="flex items-center justify-between gap-3 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs text-emerald-800">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            {notice}
          </span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="font-medium hover:underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {/* Header Banner */}
      <Card className="overflow-hidden border-border">
        <div className="flex flex-col gap-4 bg-gradient-to-r from-sky-50/80 via-indigo-50/50 to-emerald-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar
              name={profile.fullName}
              className="h-16 w-16 border-2 border-white bg-primary/10 text-lg font-semibold text-primary shadow-sm"
            />
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                {profile.fullName}
              </h2>
              <p className="text-sm text-muted-foreground">{profile.location}</p>
              <p className="text-xs text-muted-foreground">
                ({profile.timezone}) · {profile.studentNumber}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="bg-card"
              onClick={() => setModal("header")}
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-card"
              onClick={handleShare}
            >
              <Share2 className="h-3.5 w-3.5" />
              Share
            </Button>
          </div>
        </div>
      </Card>

      {/* About + Skills & Proficiencies */}
      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-foreground">
              About
            </CardTitle>
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => setModal("about")}
              aria-label="Edit about section"
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
          </CardHeader>
          <CardContent className="text-[13px] leading-relaxed text-muted-foreground">
            {profile.about || "Add a short bio about your skills and career goals."}
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Skills & Proficiencies
            </CardTitle>
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => setModal("skills")}
              aria-label="Edit skills"
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {profile.skills.map((skill) => (
              <div
                key={skill.id}
                className="flex items-center justify-between gap-3"
              >
                <Badge variant="secondary" className="font-normal">
                  {skill.name}
                </Badge>
                <div className="inline-flex items-center gap-0.5">
                  {[1, 2, 3].map((n) => (
                    <Star
                      key={n}
                      className={`h-3.5 w-3.5 ${
                        n <= skill.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Interested In Projects Like */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Interested in Projects Like
          </CardTitle>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => setModal("interests")}
            aria-label="Edit project interests"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {profile.interests.map((interest) => (
            <span
              key={interest}
              className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50/70 px-3 py-1 text-xs font-medium text-amber-900"
            >
              {interest}
            </span>
          ))}
        </CardContent>
      </Card>

      {/* Portfolio and Projects */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Portfolio and Projects
          </CardTitle>
          <Button
            variant="outline"
            size="xs"
            onClick={() => {
              setEditingProject(null);
              setModal("project");
            }}
          >
            <Plus className="h-3.5 w-3.5" />
            Add Project
          </Button>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {profile.projects.map((project) => {
            const expanded = Boolean(expandedProjects[project.id]);
            return (
              <div
                key={project.id}
                className="flex flex-col gap-3 rounded-lg border border-border p-3.5 sm:flex-row"
              >
                <div className="flex h-20 w-full shrink-0 items-center justify-center rounded-md border border-border bg-gradient-to-br from-slate-50 to-orange-50 text-primary sm:w-28">
                  <FolderGit2 className="h-7 w-7 opacity-80" />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[13px] font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <div className="flex shrink-0 items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProject(project);
                          setModal("project");
                        }}
                        className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label={`Edit ${project.title}`}
                      >
                        <Pencil className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          commit(
                            {
                              ...profile,
                              projects: profile.projects.filter(
                                (p) => p.id !== project.id,
                              ),
                            },
                            "Project removed.",
                          )
                        }
                        className="rounded p-1 text-muted-foreground hover:bg-rose-50 hover:text-rose-600"
                        aria-label={`Delete ${project.title}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                    <span>{project.date}</span>
                    {project.linkUrl ? (
                      <a
                        href={project.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-primary hover:underline"
                      >
                        GitHub
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : null}
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    {project.subtitle}
                  </p>
                  <p className="text-xs leading-relaxed text-foreground/85">
                    {expanded
                      ? project.description
                      : `${project.description.slice(0, 110)}${project.description.length > 110 ? "..." : ""}`}
                  </p>
                  {project.description.length > 110 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedProjects((prev) => ({
                          ...prev,
                          [project.id]: !expanded,
                        }))
                      }
                      className="text-[11px] font-medium text-primary hover:underline"
                    >
                      {expanded ? "Show less" : "+ See more"}
                    </button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Experiences */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Experiences
          </CardTitle>
          <Button
            variant="outline"
            size="xs"
            onClick={() => {
              setEditingExp(null);
              setModal("experience");
            }}
          >
            <Plus className="h-3.5 w-3.5" />
            Add Experience
          </Button>
        </CardHeader>
        <CardContent className="space-y-5">
          {visibleExperiences.map((exp) => (
            <div
              key={exp.id}
              className="flex items-start gap-3.5 border-b border-border pb-5 last:border-0 last:pb-0"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-indigo-600 text-white">
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[13px] font-semibold text-foreground">
                      {exp.title}{" "}
                      <span className="font-normal text-muted-foreground">
                        · {exp.dateRange}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {exp.organization} · {exp.type}
                    </p>
                  </div>
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingExp(exp);
                        setModal("experience");
                      }}
                      className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                      aria-label={`Edit ${exp.title}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        commit(
                          {
                            ...profile,
                            experiences: profile.experiences.filter(
                              (e) => e.id !== exp.id,
                            ),
                          },
                          "Experience removed.",
                        )
                      }
                      className="rounded p-1 text-muted-foreground hover:bg-rose-50 hover:text-rose-600"
                      aria-label={`Delete ${exp.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-foreground/85">
                  {exp.description}
                </p>
                {exp.skills.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-muted-foreground">
                    <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                    <span>Skills:</span>
                    {exp.skills.map((sk) => (
                      <Badge key={sk} variant="secondary" className="font-normal">
                        {sk}
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ))}

          {profile.experiences.length > 2 ? (
            <div className="border-t border-border pt-3 text-center">
              <button
                type="button"
                onClick={() => setShowAllExp((prev) => !prev)}
                className="text-xs font-medium text-foreground underline underline-offset-4 hover:text-primary"
              >
                {showAllExp
                  ? "Show fewer experiences"
                  : `See all ${profile.experiences.length} experiences`}
              </button>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {/* Education */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Education
          </CardTitle>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => setModal("education")}
            aria-label="Edit education"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-rose-600 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="text-[13px] font-semibold text-foreground">
                {profile.education.university}{" "}
                <span className="font-normal text-muted-foreground">
                  · {profile.education.graduationDate}
                </span>
              </p>
              <p className="text-xs text-muted-foreground">
                {profile.education.degree} · GPA {profile.education.gpa}
              </p>
              <p className="text-xs leading-relaxed text-foreground/85">
                {showFullEdu
                  ? profile.education.description
                  : `${profile.education.description.slice(0, 180)}${profile.education.description.length > 180 ? "..." : ""}`}
              </p>
              {profile.education.description.length > 180 ? (
                <button
                  type="button"
                  onClick={() => setShowFullEdu((prev) => !prev)}
                  className="text-[11px] font-medium text-primary hover:underline"
                >
                  {showFullEdu ? "Show less" : "See more"}
                </button>
              ) : null}
              <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-muted-foreground">
                <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                <span>Skills:</span>
                {profile.education.skills.map((sk) => (
                  <Badge key={sk} variant="secondary" className="font-normal">
                    {sk}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section Modals */}
      {modal === "header" ? (
        <HeaderEditModal
          profile={profile}
          onClose={() => setModal(null)}
          onSave={(patch) => commit({ ...profile, ...patch }, "Header updated.")}
        />
      ) : null}

      {modal === "about" ? (
        <AboutEditModal
          about={profile.about}
          onClose={() => setModal(null)}
          onSave={(about) => commit({ ...profile, about }, "About section updated.")}
        />
      ) : null}

      {modal === "skills" ? (
        <SkillsEditModal
          skills={profile.skills}
          onClose={() => setModal(null)}
          onSave={(skills) => commit({ ...profile, skills }, "Skills updated.")}
        />
      ) : null}

      {modal === "interests" ? (
        <InterestsEditModal
          interests={profile.interests}
          onClose={() => setModal(null)}
          onSave={(interests) =>
            commit({ ...profile, interests }, "Project interests updated.")
          }
        />
      ) : null}

      {modal === "project" ? (
        <ProjectEditModal
          key={editingProject?.id ?? "new-project"}
          project={editingProject}
          onClose={() => {
            setModal(null);
            setEditingProject(null);
          }}
          onSave={(project) => {
            const exists = profile.projects.some((p) => p.id === project.id);
            const nextProjects = exists
              ? profile.projects.map((p) => (p.id === project.id ? project : p))
              : [project, ...profile.projects];
            commit(
              { ...profile, projects: nextProjects },
              exists ? "Project updated." : "Project added.",
            );
          }}
        />
      ) : null}

      {modal === "experience" ? (
        <ExperienceEditModal
          key={editingExp?.id ?? "new-exp"}
          experience={editingExp}
          onClose={() => {
            setModal(null);
            setEditingExp(null);
          }}
          onSave={(exp) => {
            const exists = profile.experiences.some((e) => e.id === exp.id);
            const nextExp = exists
              ? profile.experiences.map((e) => (e.id === exp.id ? exp : e))
              : [exp, ...profile.experiences];
            commit(
              { ...profile, experiences: nextExp },
              exists ? "Experience updated." : "Experience added.",
            );
          }}
        />
      ) : null}

      {modal === "education" ? (
        <EducationEditModal
          education={profile.education}
          onClose={() => setModal(null)}
          onSave={(education) =>
            commit({ ...profile, education }, "Education updated.")
          }
        />
      ) : null}
    </div>
  );
}

function HeaderEditModal({
  profile,
  onClose,
  onSave,
}: {
  profile: FullStudentProfile;
  onClose: () => void;
  onSave: (patch: Partial<FullStudentProfile>) => void;
}) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [location, setLocation] = useState(profile.location);
  const [timezone, setTimezone] = useState(profile.timezone);
  const [email, setEmail] = useState(profile.email);
  return (
    <Modal open onClose={onClose} title="Edit Profile Header">
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ fullName, location, timezone, email });
        }}
      >
        <FormField label="Full Name" required>
          <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
        </FormField>
        <FormField label="Location">
          <Input value={location} onChange={(e) => setLocation(e.target.value)} />
        </FormField>
        <FormField label="Timezone">
          <Input value={timezone} onChange={(e) => setTimezone(e.target.value)} />
        </FormField>
        <FormField label="Email">
          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </FormField>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function AboutEditModal({
  about,
  onClose,
  onSave,
}: {
  about: string;
  onClose: () => void;
  onSave: (value: string) => void;
}) {
  const [value, setValue] = useState(about);
  return (
    <Modal open onClose={onClose} title="Edit About">
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          onSave(value);
        }}
      >
        <FormField label="Bio / Summary">
          <Textarea
            rows={5}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </FormField>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function SkillsEditModal({
  skills,
  onClose,
  onSave,
}: {
  skills: ProfileSkill[];
  onClose: () => void;
  onSave: (skills: ProfileSkill[]) => void;
}) {
  const [list, setList] = useState<ProfileSkill[]>(skills);
  const [name, setName] = useState("");
  const [rating, setRating] = useState<1 | 2 | 3>(2);

  function addSkill() {
    if (!name.trim()) return;
    setList((prev) => [
      ...prev,
      { id: `sk-${Date.now()}`, name: name.trim(), rating },
    ]);
    setName("");
  }

  return (
    <Modal open onClose={onClose} title="Edit Skills & Proficiencies">
      <div className="space-y-3">
        <div className="flex gap-2">
          <Input
            placeholder="Skill name (e.g. Docker)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Select
            className="w-28"
            value={String(rating)}
            onChange={(e) => setRating(Number(e.target.value) as 1 | 2 | 3)}
          >
            <option value="1">1 ★</option>
            <option value="2">2 ★</option>
            <option value="3">3 ★</option>
          </Select>
          <Button type="button" size="sm" onClick={addSkill}>
            Add
          </Button>
        </div>

        <div className="max-h-56 space-y-2 overflow-y-auto">
          {list.map((sk) => (
            <div
              key={sk.id}
              className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-xs"
            >
              <span className="font-medium text-foreground">{sk.name}</span>
              <div className="flex items-center gap-2">
                <Select
                  className="h-7 w-20 text-xs"
                  value={String(sk.rating)}
                  onChange={(e) =>
                    setList((prev) =>
                      prev.map((item) =>
                        item.id === sk.id
                          ? { ...item, rating: Number(e.target.value) as 1 | 2 | 3 }
                          : item,
                      ),
                    )
                  }
                >
                  <option value="1">1 ★</option>
                  <option value="2">2 ★</option>
                  <option value="3">3 ★</option>
                </Select>
                <button
                  type="button"
                  onClick={() => setList((prev) => prev.filter((i) => i.id !== sk.id))}
                  className="text-muted-foreground hover:text-rose-600"
                  aria-label={`Remove ${sk.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="button" size="sm" onClick={() => onSave(list)}>
            Save Skills
          </Button>
        </div>
      </div>
    </Modal>
  );
}

function InterestsEditModal({
  interests,
  onClose,
  onSave,
}: {
  interests: string[];
  onClose: () => void;
  onSave: (interests: string[]) => void;
}) {
  const [text, setText] = useState(interests.join(", "));
  return (
    <Modal open onClose={onClose} title="Edit Project Interests">
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          onSave(
            text
              .split(",")
              .map((i) => i.trim())
              .filter(Boolean),
          );
        }}
      >
        <FormField label="Interests (comma-separated)">
          <Textarea
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Backend Software Development, Data Science Support, UX/UI Design"
          />
        </FormField>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            Save Interests
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function ProjectEditModal({
  project,
  onClose,
  onSave,
}: {
  project: ProfileProject | null;
  onClose: () => void;
  onSave: (project: ProfileProject) => void;
}) {
  const [title, setTitle] = useState(project?.title ?? "");
  const [date, setDate] = useState(project?.date ?? "Dec 2026");
  const [subtitle, setSubtitle] = useState(project?.subtitle ?? "");
  const [linkUrl, setLinkUrl] = useState(project?.linkUrl ?? "");
  const [description, setDescription] = useState(project?.description ?? "");

  return (
    <Modal
      open
      onClose={onClose}
      title={project ? "Edit Project" : "Add Project"}
    >
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          onSave({
            id: project?.id ?? `prj-${Date.now()}`,
            title: title.trim(),
            date: date.trim(),
            subtitle: subtitle.trim(),
            linkUrl: linkUrl.trim(),
            description: description.trim(),
          });
        }}
      >
        <FormField label="Project Title" required>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </FormField>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormField label="Date">
            <Input value={date} onChange={(e) => setDate(e.target.value)} />
          </FormField>
          <FormField label="GitHub / Live URL">
            <Input
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://github.com/..."
            />
          </FormField>
        </div>
        <FormField label="Tech Stack / Subtitle">
          <Input
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Python · NumPy · FastAPI"
          />
        </FormField>
        <FormField label="Description" required>
          <Textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </FormField>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            Save Project
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function ExperienceEditModal({
  experience,
  onClose,
  onSave,
}: {
  experience: ProfileExperience | null;
  onClose: () => void;
  onSave: (exp: ProfileExperience) => void;
}) {
  const [title, setTitle] = useState(experience?.title ?? "");
  const [organization, setOrganization] = useState(experience?.organization ?? "");
  const [type, setType] = useState(experience?.type ?? "Internship");
  const [dateRange, setDateRange] = useState(experience?.dateRange ?? "");
  const [description, setDescription] = useState(experience?.description ?? "");
  const [skillsText, setSkillsText] = useState(experience?.skills.join(", ") ?? "");

  return (
    <Modal
      open
      onClose={onClose}
      title={experience ? "Edit Experience" : "Add Experience"}
    >
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          onSave({
            id: experience?.id ?? `exp-${Date.now()}`,
            title: title.trim(),
            organization: organization.trim(),
            type: type.trim(),
            dateRange: dateRange.trim(),
            description: description.trim(),
            skills: skillsText
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          });
        }}
      >
        <FormField label="Role / Title" required>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </FormField>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormField label="Organization" required>
            <Input
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
            />
          </FormField>
          <FormField label="Type">
            <Input
              value={type}
              onChange={(e) => setType(e.target.value)}
              placeholder="Internship / Part-time / Volunteer"
            />
          </FormField>
        </div>
        <FormField label="Date Range">
          <Input
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            placeholder="May 2026 - Present"
          />
        </FormField>
        <FormField label="Description" required>
          <Textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </FormField>
        <FormField label="Skills (comma-separated)">
          <Input
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            placeholder="Communication, Leadership, TypeScript"
          />
        </FormField>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            Save Experience
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function EducationEditModal({
  education,
  onClose,
  onSave,
}: {
  education: ProfileEducation;
  onClose: () => void;
  onSave: (edu: ProfileEducation) => void;
}) {
  const [university, setUniversity] = useState(education.university);
  const [graduationDate, setGraduationDate] = useState(education.graduationDate);
  const [degree, setDegree] = useState(education.degree);
  const [gpa, setGpa] = useState(education.gpa);
  const [description, setDescription] = useState(education.description);
  const [skillsText, setSkillsText] = useState(education.skills.join(", "));

  return (
    <Modal open onClose={onClose} title="Edit Education">
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          onSave({
            university: university.trim(),
            graduationDate: graduationDate.trim(),
            degree: degree.trim(),
            gpa: gpa.trim(),
            description: description.trim(),
            skills: skillsText
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          });
        }}
      >
        <FormField label="University" required>
          <Input
            value={university}
            onChange={(e) => setUniversity(e.target.value)}
          />
        </FormField>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormField label="Degree / Programme" required>
            <Input value={degree} onChange={(e) => setDegree(e.target.value)} />
          </FormField>
          <FormField label="Graduation Date">
            <Input
              value={graduationDate}
              onChange={(e) => setGraduationDate(e.target.value)}
            />
          </FormField>
        </div>
        <FormField label="GPA">
          <Input value={gpa} onChange={(e) => setGpa(e.target.value)} />
        </FormField>
        <FormField label="Description">
          <Textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </FormField>
        <FormField label="Skills (comma-separated)">
          <Input
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
          />
        </FormField>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm">
            Save Education
          </Button>
        </div>
      </form>
    </Modal>
  );
}
