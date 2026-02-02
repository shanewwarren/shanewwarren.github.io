import type { ReactNode } from "react";

interface Props {
	children: ReactNode;
}

export function CardGrid({ children }: Props) {
	return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>;
}
