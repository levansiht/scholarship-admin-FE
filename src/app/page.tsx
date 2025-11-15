import { redirect } from "next/navigation";

export default function Home() {
	// Middleware sẽ handle redirect, nhưng để đảm bảo không có màn hình trắng
	// Redirect ngay lập tức
	redirect("/login");
}

