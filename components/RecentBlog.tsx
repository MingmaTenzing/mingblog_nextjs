import Image from "next/image";

export default function RecentBlog() {
  const image_url =
    "https://cdn.sanity.io/images/kng3jsea/production/d1a9f8fd5db9430f28423818b61e5297557c0f48-1182x727.jpg";
  return (
    <div>
      <h2 className=" text-3xl font-bold">Recent Blog Posts </h2>

      <div>
        <div>
          {/* this is the top blog post */}
          <Image
            src="https://cdn.sanity.io/images/kng3jsea/production/d1a9f8fd5db9430f28423818b61e5297557c0f48-1182x727.jpg"
            alt="image of recent blog post"
            width={500}
            height={228}
          ></Image>
          <p className=" font-bold text-gray-600">Nov 3, 2023</p>

          <h3 className="font-bold text-2xl">
            What I learned from Twitter Clone?
          </h3>
          <p className=" ">
            Back a year ago, I was just getting started with my coding journey.
            I learned HTML, CSS, Javascript, then created a movies info site
            using tmdb api called ZingFlix, by far it was the hardest project at
            that tim....
          </p>

          <div className=" flex items-center space-x-2">
             {/* categories included */}
            <div className=" border hover:border-white not-dark:hover:border-gray-400 cursor-pointer  bg-secondary  px-4 py-2 rounded-full">
              <p className="text-sm text-primary">Coding Journey</p>
            </div>
            <div className=" border hover:border-white cursor-pointer  bg-secondary not-dark:hover:border-gray-400   px-4 py-2 rounded-full">
              <p className="text-sm text-primary">Nextjs</p>
            </div>
          </div>
        </div>
        <div>{/* here's the second  */}</div>
      </div>
    </div>
  );
}
