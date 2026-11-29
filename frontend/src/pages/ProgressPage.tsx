import { useEffect, useState } from "react";
import {
  Artwork,
  DisplayDate,
  PageFrame,
  PageHeading,
  PageLink,
  Panel,
  SectionTitle,
  StatCard,
} from "./HomePage";
import type { ArtworkData, MetricValues } from "./HomePage";
import { BACKEND_API_URL } from "../config/api";
import { useNavigate } from "react-router-dom";

export type ProgressWork = ArtworkData;
export type ProgressPageData = {
  userId: string;
  works: ProgressWork[];
  history: { date: string; label?: string; metrics: MetricValues }[];
  summary: {
    registeredWorks: number;
    completedAnalyses: number;
    completedExercises: number;
    assignedExercises: number;
  };
};
export type ProgressPageProps = { data?: ProgressPageData };

/** API -> data: snapshot autorizado del usuario. Fechas ISO, contadores number
 * y metrics [contraste, iluminación, balance], cada valor entre 0 y 100.
 * history admite cualquier cantidad de puntos, incluso cero o uno.
 */
export default function ProgressPage({ user }) {
  const [data, setData] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    const getData = async () => {
      const response = await fetch(`${BACKEND_API_URL}/works/progress`, {
        method: "POST",
        body: JSON.stringify({ user_id: user.id_user }),
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      if (response.ok) {
        setData(await response.json());
      } else {
        alert("Ocurrio algo al cargar tu progreso");
        navigate("/");
      }
    };
    getData();
  }, [user]);

  if(!data){
      return <div>Cargando...</div>
  }

  return <ProgressContent key={user.userId} data={data} />;
}

function ProgressContent({ data }) {
  const clamp = (value: number) =>
    Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  const works = data.works.map((work) => ({
    ...work,
  }));
  const history = [...data.history].sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  const series = [
    { label: "Contraste", color: "stroke-[#f52e70]", dot: "text-[#f52e70]" },
    { label: "Iluminación", color: "stroke-[#e8a136]", dot: "text-[#e8a136]" },
    { label: "Balance", color: "stroke-[#208a6e]", dot: "text-[#208a6e]" },
  ].map((line, metric) => ({
    ...line,
    values: history.map((entry) => clamp(entry.metrics[metric])),
  }));

  return (
    <PageFrame>
      <PageHeading
        eyebrow="MIRA TU CAMINO"
        title="Mi progreso artístico"
        description="Compara tus obras a lo largo del tiempo, sin reducir tu creatividad a una nota."
        action={<PageLink to="/gallery">Explorar mis obras →</PageLink>}
      />
      <div className="mb-[18px] grid gap-[15px] sm:grid-cols-3">
        <StatCard
          label="Obras registradas"
          value={data.work_registered}
          note={undefined}
        />
        <StatCard
          label="Análisis completados"
          value={data.analisis_registered}
          note={
            data.analisis_registered > 0
              ? "Historial disponible"
              : "Sin análisis"
          }
        />
        <StatCard
          label="Ejercicios completados"
          value={data.exercises_completed ? data.exercises_completed : 0}
          note={`De ${data.total_exercises} asignados`}
        />
      </div>
      <div className="">
        <Panel>
          <SectionTitle>Evolución de tus métricas</SectionTitle>
          <p className="mt-3 text-[12px] leading-5 text-[#8b7b6b]">
            Variaciones medidas en obras sucesivas. No constituyen una
            calificación.
          </p>
          <div className="mt-3 rounded-xl bg-[#fff9f2] p-3">
            <svg
              viewBox="0 0 520 205"
              role="img"
              aria-label={`Evolución de contraste, iluminación y balance en ${history.length} obras`}
              className="h-auto w-full"
            >
              {[20, 40, 60, 80, 100].map((value) => (
                <g key={value}>
                  <line
                    x1="40"
                    x2="502"
                    y1={176 - value * 1.4}
                    y2={176 - value * 1.4}
                    className="stroke-[#eee1d2] stroke-1"
                  />
                  <text
                    x="14"
                    y={179 - value * 1.4}
                    className="fill-[#958272] text-[9px]"
                  >
                    {value}
                  </text>
                </g>
              ))}
              {series.map((line) => (
                <polyline
                  key={line.label}
                  points={line.values
                    .map(
                      (value, index) =>
                        `${46 + index * (445 / Math.max(history.length - 1, 1))},${176 - value * 1.4}`,
                    )
                    .join(" ")}
                  className={`fill-none stroke-[3] ${line.color}`}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
              {history.map((entry, index) =>
                index !== 0 &&
                index !== history.length - 1 &&
                index % Math.max(1, Math.ceil((history.length - 1) / 5)) !==
                  0 ? null : (
                  <text
                    key={`${entry.date}-${index}`}
                    x={46 + index * (445 / Math.max(history.length - 1, 1))}
                    y="199"
                    textAnchor={index === history.length - 1 ? "end" : "start"}
                    className="fill-[#958272] text-[9px]"
                  >
                    {entry.label ?? (
                      <DisplayDate
                        value={entry.date}
                        options={{ year: undefined }}
                      />
                    )}
                  </text>
                ),
              )}
              {history.length === 1 &&
                series.map((line) => (
                  <circle
                    key={line.label}
                    cx="46"
                    cy={176 - line.values[0] * 1.4}
                    r="3"
                    className={`fill-[#fffdf9] stroke-[2] ${line.color}`}
                  />
                ))}
            </svg>
          </div>
          {history.length === 0 && (
            <p className="mt-3 text-[12px] text-[#8b7565]">
              Todavía no hay métricas en el historial.
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-4 text-[11px]">
            {series.map((line) => (
              <span key={line.label} className={line.dot}>
                ● {line.label}
              </span>
            ))}
          </div>
        </Panel>
      </div>
      <Panel className="mt-[18px]">
        <SectionTitle>Línea de tiempo</SectionTitle>
        <div className="mt-3 grid grid-cols-2 gap-[13px] sm:grid-cols-3 xl:grid-cols-6">
          {works.map((work) => (
            <div key={work.work_id}>
              <div className="h-[100px] overflow-hidden rounded-[10px]">
                <Artwork
                  kind="landscape"
                  imageUrl={work.image_url}
                  imageAlt={work.title}
                />
              </div>
              <h3 className="mt-[10px] text-[12px] leading-4 font-bold">
                {work.title}
              </h3>
              <p className="text-[12px] text-[#8b7565]">
                <DisplayDate value={work.date} />
              </p>
            </div>
          ))}
        </div>
      </Panel>
    </PageFrame>
  );
}
