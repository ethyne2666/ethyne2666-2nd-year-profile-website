import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTheme } from "./useTheme";
import NotFound from "../pages/NotFound";
import { BlogIndex, BlogPage, StudyIndex, StudyPage } from "./StaticPages";
import { posts, studies } from "./catalog";

export default function LearningRoute({ kind }: { kind: "blog" | "system-design" }) {
  useTheme();
  const { slug } = useParams();
  const study = kind === "system-design" ? studies.find(s => s.path === "/system-design/" + slug) : undefined;
  const post = kind === "blog" ? posts.find(p => p.slug === slug) : undefined;
  const title = study?.title ?? post?.title ?? (kind === "blog" ? "Technical Blog" : "System Design Case Studies");
  useEffect(() => {
    const previous = document.title;
    document.title = title + " | Ethyne";
    window.scrollTo(0, 0);
    return () => { document.title = previous; };
  }, [title]);
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const modulePath = "/reading-navigation.js";
    void import(/* @vite-ignore */ modulePath).then((module: { bindCopyButtons: () => () => void }) => {
      if (!cancelled) cleanup = module.bindCopyButtons();
    });
    return () => { cancelled = true; cleanup?.(); };
  }, [slug]);
  if (slug && !study && !post) return <NotFound />;
  return <><link rel="stylesheet" href="/learning-hub.css" /><link rel="stylesheet" href="/ethyne-visual.css" />
    {study ? <StudyPage item={study} /> : post ? <BlogPage item={post} /> : kind === "blog" ? <BlogIndex /> : <StudyIndex />}
  </>;
}
