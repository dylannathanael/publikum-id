"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Shield, UserPlus } from "lucide-react";
import { Profile, UserRole } from "@/lib/types";
import { getRoleLabel } from "@/lib/utils";

interface TeamManagementClientProps {
  initialProfiles: Profile[];
  currentUser: Profile;
}

export function TeamManagementClient({
  initialProfiles,
  currentUser,
}: TeamManagementClientProps) {
  const [profiles, setProfiles] = useState<Profile[]>(initialProfiles);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>("wartawan");
  const [bio, setBio] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/cms/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ full_name: fullName, email, role, bio }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          message: data.error || "Gagal menambahkan anggota tim.",
        });
        return;
      }

      setProfiles((prev) => [data.profile as Profile, ...prev]);
      setFullName("");
      setEmail("");
      setBio("");
      setRole("wartawan");
      setFeedback({
        type: "success",
        message: "Anggota redaksi baru berhasil ditambahkan.",
      });
    } catch {
      setFeedback({ type: "error", message: "Terjadi kesalahan jaringan." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleRoleChange = async (id: string, nextRole: UserRole) => {
    setBusyId(id);
    setFeedback(null);
    try {
      const res = await fetch("/api/cms/team", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, role: nextRole }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          message: data.error || "Gagal memperbarui peran.",
        });
        return;
      }
      setProfiles((prev) =>
        prev.map((p) => (p.id === id ? (data.profile as Profile) : p))
      );
      setFeedback({
        type: "success",
        message: `Peran berhasil diperbarui menjadi ${getRoleLabel(nextRole)}.`,
      });
    } catch {
      setFeedback({ type: "error", message: "Terjadi kesalahan jaringan." });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8">
      <div className="pb-6 border-b border-[#0B0B0D] dark:border-white flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E11D2E] font-semibold">
            Otoritas Pemimpin Redaksi
          </span>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-[-0.03em]">
            Manajemen Tim &amp; Peran Redaksi
          </h1>
        </div>
        <span className="inline-flex items-center gap-1.5 border border-[#E4E4E7] dark:border-[#27272A] px-3 py-1.5 font-mono text-xs">
          <Shield className="h-3.5 w-3.5 text-[#E11D2E]" />
          {profiles.length} Anggota Aktif
        </span>
      </div>

      {feedback && (
        <div
          className={`mt-5 flex items-center justify-between border px-4 py-3 text-xs font-medium ${
            feedback.type === "error"
              ? "border-[#E11D2E] bg-[#E11D2E]/10 text-[#E11D2E]"
              : "border-[#0B0B0D] dark:border-white bg-[#F4F4F0] dark:bg-[#141418]"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {feedback.type === "error" ? (
              <AlertCircle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E11D2E]" />
            )}
            {feedback.message}
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="font-mono uppercase text-[10px] underline"
          >
            Tutup
          </button>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Team Roster (8 cols) */}
        <div className="lg:col-span-8 divide-y divide-[#E4E4E7] dark:divide-[#27272A] border border-[#E4E4E7] dark:border-[#27272A]">
          {profiles.map((member) => (
            <div
              key={member.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#0B0B0D]"
            >
              <div className="flex items-start gap-3.5">
                {member.avatar_url ? (
                  <img
                    src={member.avatar_url}
                    alt={member.full_name}
                    className="h-12 w-12 object-cover editorial-photo-bw border border-[#E4E4E7] dark:border-[#27272A] shrink-0"
                  />
                ) : (
                  <div className="h-12 w-12 bg-[#0B0B0D] text-white flex items-center justify-center font-display font-bold text-sm shrink-0">
                    {member.full_name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-base font-extrabold">
                      {member.full_name}
                    </h2>
                    {member.id === currentUser.id && (
                      <span className="font-mono text-[10px] uppercase text-[#E11D2E]">
                        (Anda)
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    {member.email}
                  </p>
                  <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA] line-clamp-2">
                    {member.bio}
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] mb-1">
                  Peran Akses
                </label>
                <select
                  disabled={busyId === member.id}
                  value={member.role}
                  onChange={(e) =>
                    handleRoleChange(member.id, e.target.value as UserRole)
                  }
                  className="border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] px-3 py-2 font-display text-xs font-bold uppercase tracking-[0.06em] focus:border-[#E11D2E] focus:outline-none"
                >
                  <option value="wartawan">Wartawan</option>
                  <option value="editor">Editor Desk</option>
                  <option value="pemred">Pemimpin Redaksi</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        {/* Invite / Add New Journalist Form (4 cols) */}
        <aside className="lg:col-span-4">
          <form
            onSubmit={handleAddMember}
            className="border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418] p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <UserPlus className="h-4 w-4 text-[#E11D2E]" />
              <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.08em]">
                Undang Anggota Redaksi
              </h2>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Mis. Bagas Mahendra"
                className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] px-3 py-2 text-xs focus:border-[#0B0B0D] dark:focus:border-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1">
                Email Redaksi
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="bagas@publikum.id"
                className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] px-3 py-2 text-xs focus:border-[#0B0B0D] dark:focus:border-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1">
                Peran Awal
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] px-3 py-2 text-xs font-semibold focus:outline-none"
              >
                <option value="wartawan">Wartawan</option>
                <option value="editor">Editor Desk</option>
                <option value="pemred">Pemimpin Redaksi</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1">
                Bio / Desk Liputan
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Desk liputan dan spesialisasi jurnalis..."
                className="w-full border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#0B0B0D] px-3 py-2 text-xs focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#0B0B0D] dark:bg-[#E11D2E] px-4 py-3 font-display text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-[#E11D2E] transition-colors disabled:opacity-50"
            >
              {submitting ? "Menambahkan..." : "Tambahkan ke Redaksi"}
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
