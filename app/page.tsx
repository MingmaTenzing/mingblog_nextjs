import Image from "next/image";
import "@/app/globals.css";
import Header from "@/components/Header";
import RecentBlog from "@/components/RecentBlog";
export default function Home() {
  return (
    <div className="">
      <Header></Header>
      <RecentBlog></RecentBlog>
    </div>
  );
}
