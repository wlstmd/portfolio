"use client";

import { useState } from "react";

type Category = "교내" | "외부";

type Award = {
  year: string;
  event: string;
  result: string;
  category: Category;
};

const awards = (
  [
    {
      year: "2023",
      event: "경북소프트웨어마이스터고 창업 경진대회",
      result: "동상",
      category: "교내",
    },
    {
      year: "2023",
      event: "경북소프트웨어마이스터고 포트폴리오 경진 대회",
      result: "동상",
      category: "교내",
    },
    {
      year: "2023",
      event: "경북소프트웨어마이스터고등학교 Java 프로그래밍 교과",
      result: "교과 우수상",
      category: "교내",
    },
    {
      year: "2023",
      event: "경북소프트웨어마이스터고 프로그래밍 언어 뽐내기 대회",
      result: "동상",
      category: "교내",
    },
    {
      year: "2024",
      event: "경북기능경기대회 (클라우드 컴퓨팅)",
      result: "장려상",
      category: "외부",
    },
    {
      year: "2024",
      event: "경북소프트웨어마이스터고 창업 경진대회",
      result: "금상",
      category: "교내",
    },
    {
      year: "2024",
      event: "경북소프트웨어마이스터고 캡스톤 프로젝트",
      result: "장려상",
      category: "교내",
    },
    {
      year: "2024",
      event: "경북 SW·AI 인재양성 프로젝트",
      result: "우수상",
      category: "외부",
    },
    {
      year: "2024",
      event: "경북소프트웨어마이스터고 포트폴리오 경진 대회",
      result: "은상",
      category: "교내",
    },
    {
      year: "2024",
      event: "경북소프트웨어마이스터고등학교 응용프로그래밍개발 교과",
      result: "교과 우수상",
      category: "교내",
    },
    {
      year: "2024",
      event: "경북소프트웨어마이스터고등학교 UI/UX구현 교과",
      result: "교과 우수상",
      category: "교내",
    },
    {
      year: "2025",
      event: "경북기능경기대회 (클라우드 컴퓨팅)",
      result: "은상",
      category: "외부",
    },
    {
      year: "2025",
      event: "경북소프트웨어마이스터고 캡스톤 프로젝트",
      result: "은상",
      category: "교내",
    },
    {
      year: "2025",
      event: "전국기능경기대회 (클라우드 컴퓨팅)",
      result: "우수상",
      category: "외부",
    },
    {
      year: "2026",
      event: "경북소프트웨어마이스터고등학교 기능상",
      result: "수상",
      category: "교내",
    },
    {
      year: "2026",
      event: "경북소프트웨어마이스터고등학교 봉사상",
      result: "수상",
      category: "교내",
    },
    {
      year: "2026",
      event: "제1회 일상뒤집기 공모전",
      result: "장려상",
      category: "외부",
    },
  ] as Award[]
).sort((a, b) => Number(b.year) - Number(a.year));

export default function Awards() {
  const [tab, setTab] = useState<Category>("교내");
  const rows = awards.filter((a) => a.category === tab);
  const count = (c: Category) => awards.filter((a) => a.category === c).length;

  return (
    <section id="awards" className="section">
      <div className="section-title reveal">
        <p className="kicker">2023 – 2026</p>
        <h2>수상 내역</h2>
      </div>

      <div className="awards-tabs reveal">
        {(["교내", "외부"] as Category[]).map((c) => (
          <button
            key={c}
            type="button"
            className={tab === c ? "is-active" : undefined}
            onClick={() => setTab(c)}
          >
            {c} <b>{count(c)}</b>
          </button>
        ))}
      </div>

      <div className="bento-card span-12 reveal awards-table-wrap">
        <table className="awards-table">
          <thead>
            <tr>
              <th>연도</th>
              <th>대회명</th>
              <th>수상</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a, i) => (
              <tr key={i}>
                <td>{a.year}</td>
                <td>{a.event}</td>
                <td>{a.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
