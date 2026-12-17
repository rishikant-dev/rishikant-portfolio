import { profile } from '../data/portfolioData';

export default function About() {
  return (
    <section
      id="about"
      className="relative mx-auto flex min-h-[75svh] w-[94%] max-w-[1920px] items-center justify-end py-24"
    >
      <div className="w-full max-w-[780px] lg:mr-10">
        <h2 className="text-lg font-normal uppercase tracking-[7px] text-[#c2a4ff] sm:text-[22px]">
          About Me
        </h2>
        <p className="mt-5 text-[24px] font-semibold leading-[1.35] tracking-[0.5px] text-[#eae5ec] sm:text-[34px] xl:text-[42px]">
          {profile.aboutText}
        </p>
        <div className="mt-8 flex flex-wrap gap-8 border-t border-white/10 pt-6 text-sm text-[#adacac]">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#c2a4ff]">Education</p>
            <p className="mt-1 font-medium text-[#eae5ec]">{profile.education.degree}</p>
            <p className="text-xs text-[#adacac]">{profile.education.school} · {profile.education.gpa}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#c2a4ff]">Deployments</p>
            <p className="mt-1 font-medium text-[#eae5ec]">4 Live Full-Stack &amp; Java Apps</p>
            <p className="text-xs text-[#adacac]">Render · GitHub Actions CI · Docker</p>
          </div>
        </div>
      </div>
    </section>
  );
}
