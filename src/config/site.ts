type ProfileLink = {
  label: string;
  href: string;
  icon: "github" | "instagram" | "email";
};

// 처음 만든 뒤 여기의 GitHub 아이디만 자신의 아이디로 바꾸세요.
// 예: const githubId = "octocat";
const githubId = "your-github-id";

export const site: {
  name: string;
  title: string;
  description: string;
  profileImage: string;
  bio: string;
  location: string;
  links: ProfileLink[];
} = {
  name: githubId,
  title: `${githubId}'s TIL`,
  description: "오늘 배운 것을 기록하는 개발 학습 노트",
  profileImage: `https://github.com/${githubId}.png?size=240`,
  bio: "나의 개발 학습 기록",
  location: "대한민국",
  links: [
    { label: "GitHub", href: `https://github.com/${githubId}`, icon: "github" },
  ],
};
