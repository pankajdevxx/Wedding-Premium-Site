import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles, Users } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { CornerFlourishes, GoldDivider } from "./MandalaOrnament";

const TABS = [
  { id: "groom", label: "Var Paksha", sub: "वर पक्ष" },
  { id: "bride", label: "Vadhu Paksha", sub: "वधू पक्ष" },
  { id: "invites", label: "Special Invites", sub: "आग्रह" },
];

function FamilyGroupBlock({ title, names }) {
  return (
    <div className="rounded-2xl border border-royal-gold/30 bg-royal-deep/75 px-4 py-3 text-center">
      <h4 className="font-display text-xs uppercase tracking-[0.16em] text-royal-goldLight mb-1.5">
        {title}
      </h4>
      <div className="space-y-1">
        {names.map((person) => (
          <p key={person} className="text-xs sm:text-sm text-royal-ivory/95 leading-snug">
            {person}
          </p>
        ))}
      </div>
    </div>
  );
}

function GroomFamilyCard({ groomFamily }) {
  return (
    <div className="royal-card relative rounded-3xl p-5 space-y-3 h-full">
      <CornerFlourishes />
      <div className="text-center pb-1">
        <span className="inline-flex items-center gap-1.5 text-xs font-hindi text-royal-goldLight">
          <Users className="w-3.5 h-3.5 text-royal-gold" />
          {groomFamily.sideLabel}
        </span>
        <h3 className="font-display text-xl text-royal-ivory mt-0.5">
          {groomFamily.familyName}
        </h3>
        <p className="text-[11px] text-royal-cream/65">{groomFamily.hometown}</p>
      </div>

      <FamilyGroupBlock
        title={groomFamily.parents.title}
        names={groomFamily.parents.names}
      />
      <FamilyGroupBlock
        title={groomFamily.grandparents.title}
        names={groomFamily.grandparents.names}
      />
      <FamilyGroupBlock
        title={groomFamily.siblings.title}
        names={groomFamily.siblings.names}
      />
      <FamilyGroupBlock
        title={groomFamily.chachaChachi.title}
        names={groomFamily.chachaChachi.names}
      />
      <FamilyGroupBlock
        title={groomFamily.mamaMami.title}
        names={groomFamily.mamaMami.names}
      />
    </div>
  );
}

function BrideFamilyCard({ brideFamily }) {
  return (
    <div className="royal-card relative rounded-3xl p-5 space-y-3 h-full">
      <CornerFlourishes />
      <div className="text-center pb-1">
        <span className="inline-flex items-center gap-1.5 text-xs font-hindi text-royal-goldLight">
          <Users className="w-3.5 h-3.5 text-royal-gold" />
          {brideFamily.sideLabel}
        </span>
        <h3 className="font-display text-xl text-royal-ivory mt-0.5">
          {brideFamily.familyName}
        </h3>
        <p className="text-[11px] text-royal-cream/65">{brideFamily.hometown}</p>
      </div>

      <FamilyGroupBlock
        title={brideFamily.parents.title}
        names={brideFamily.parents.names}
      />
      <FamilyGroupBlock
        title={brideFamily.grandparents.title}
        names={brideFamily.grandparents.names}
      />
      <FamilyGroupBlock
        title={brideFamily.siblings.title}
        names={brideFamily.siblings.names}
      />
      <FamilyGroupBlock
        title={brideFamily.chachaChachi.title}
        names={brideFamily.chachaChachi.names}
      />
      <FamilyGroupBlock
        title={brideFamily.mamaMami.title}
        names={brideFamily.mamaMami.names}
      />

      <p className="font-serif italic text-xs text-center text-royal-goldLight/85 pt-2 px-2">
        &ldquo;{brideFamily.specialNote}&rdquo;
      </p>
    </div>
  );
}

function SpecialInvitesStack({ groomFamily }) {
  return (
    <div className="space-y-4 h-full flex flex-col justify-between">
      {/* Darshnabhilashi */}
      <div className="royal-card relative rounded-3xl p-5 text-center space-y-2">
        <CornerFlourishes />
        <p className="font-hindi text-base font-semibold text-royal-goldLight">
          {groomFamily.darshnabhilashi.title}
        </p>
        <p className="text-[11px] text-royal-cream/70">
          {groomFamily.darshnabhilashi.subtitle}
        </p>
        <div className="pt-1 space-y-1">
          {groomFamily.darshnabhilashi.names.map((line) => (
            <p key={line} className="text-xs sm:text-sm text-royal-ivory/95">
              {line}
            </p>
          ))}
        </div>
      </div>

      {/* Swagatotsuk */}
      <div className="royal-card relative rounded-3xl p-5 text-center space-y-2">
        <CornerFlourishes />
        <p className="font-hindi text-base font-semibold text-royal-goldLight">
          {groomFamily.swagatotsuk.title}
        </p>
        <p className="text-[11px] text-royal-cream/70">
          {groomFamily.swagatotsuk.subtitle}
        </p>
        <div className="pt-1 space-y-1">
          {groomFamily.swagatotsuk.names.map((line) => (
            <p key={line} className="text-xs sm:text-sm text-royal-ivory/95">
              {line}
            </p>
          ))}
        </div>
      </div>

      {/* Bal-Agrah (Cute Kids Invite) */}
      <div className="relative rounded-3xl p-5 text-center border-2 border-dashed border-royal-gold/60 bg-gradient-to-br from-[#630916] to-[#3B0303] shadow-gold space-y-2.5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal-gold/20 border border-royal-gold/40 text-xs font-hindi text-royal-goldLight">
          <Sparkles className="w-3.5 h-3.5 text-royal-gold" />
          <span>{groomFamily.balAgrah.title}</span>
          <Heart className="w-3.5 h-3.5 text-pink-300 fill-pink-300" />
        </div>

        <p className="font-hindi text-sm sm:text-base text-royal-ivory font-medium leading-relaxed px-1">
          &ldquo;{groomFamily.balAgrah.quote}&rdquo;
        </p>
        <p className="font-serif italic text-xs text-royal-cream/80">
          {groomFamily.balAgrah.translation}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {groomFamily.balAgrah.kidsNames.map((kid) => (
            <span
              key={kid}
              className="px-3 py-1 rounded-full bg-royal-deep/85 border border-royal-gold/35 text-xs text-royal-goldLight font-medium"
            >
              ✿ {kid}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Responsive Family Details:
 * - Mobile Mode (< md): Clean tabbed switcher so small screens stay compact & uncluttered.
 * - Desktop Mode (>= md): Side-by-side 3-column royal showcase displaying Var Paksha,
 *   Vadhu Paksha, and Special Invites (Darshnabhilashi, Swagatotsuk, Bal-Agrah) together.
 */
export default function FamilyDetails() {
  const [activeTab, setActiveTab] = useState("groom");
  const { groomFamily, brideFamily } = weddingData;

  return (
    <section id="family" className="px-4 md:px-6 py-6 md:py-10">
      <div className="text-center mb-5 md:mb-7">
        <p className="font-display text-[11px] md:text-xs uppercase tracking-[0.28em] text-royal-gold">
          Parivar &amp; Aashirwad
        </p>
        <h2 className="font-display text-2xl md:text-3xl text-royal-ivory mt-1">
          The Royal Families
        </h2>
        <p className="text-xs md:text-sm text-royal-cream/70 mt-1">
          With warm blessings &amp; heartfelt welcome from both families
        </p>
        <GoldDivider className="my-3" />
      </div>

      {/* MOBILE MODE: Tab Navigation Pills + Tab Panel */}
      <div className="md:hidden">
        <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-royal-deep/90 border border-royal-gold/35 mb-4">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-xl py-2.5 px-2 text-center transition-colors focus:outline-none ${
                  isActive
                    ? "text-[#3A0303]"
                    : "text-royal-cream/80 hover:text-royal-goldLight"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="familyActiveTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="transform-gpu absolute inset-0 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F5E29C] to-[#D4AF37] shadow-gold"
                  />
                )}
                <span className="relative z-10 block font-display text-[11px] font-bold tracking-wide leading-tight">
                  {tab.label}
                </span>
                <span className="relative z-10 block font-hindi text-[10px] opacity-85 mt-0.5">
                  {tab.sub}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "groom" && (
            <motion.div
              key="groom"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="transform-gpu"
            >
              <GroomFamilyCard groomFamily={groomFamily} />
            </motion.div>
          )}

          {activeTab === "bride" && (
            <motion.div
              key="bride"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="transform-gpu"
            >
              <BrideFamilyCard brideFamily={brideFamily} />
            </motion.div>
          )}

          {activeTab === "invites" && (
            <motion.div
              key="invites"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="transform-gpu"
            >
              <SpecialInvitesStack groomFamily={groomFamily} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* DESKTOP MODE: 3-Column Royal Showcase */}
      <div className="hidden md:grid md:grid-cols-3 gap-5 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="transform-gpu"
        >
          <GroomFamilyCard groomFamily={groomFamily} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="transform-gpu"
        >
          <BrideFamilyCard brideFamily={brideFamily} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="transform-gpu"
        >
          <SpecialInvitesStack groomFamily={groomFamily} />
        </motion.div>
      </div>
    </section>
  );
}
