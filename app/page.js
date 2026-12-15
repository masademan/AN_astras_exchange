// import Link from "next/link";

// export default function Home() {
//   return (
//     <main>
//       <Link href="/dashboard">Visit Dashboard</Link>
//     </main>
//   );
// };

import { redirect } from "next/navigation";

export default function Home() {
  redirect("/dashboard");
};
