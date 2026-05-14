import Image from "next/image";

interface AuthorAvatarProps {
    name: string;
    avatarUrl?: string | null;
    size?: number;
}

function getInitials(name: string): string {
    if (!name || typeof name !== "string") return "NA";
    const parts = name.trim().split(" ");
    if (parts.length === 1) {
        return parts[0].substring(0, 2).toUpperCase();
    }
    return parts
        .map((part) => part.substring(0, 1).toUpperCase())
        .join("")
        .substring(0, 2);
}

export default function AuthorAvatar({
    name,
    avatarUrl,
    size = 56,
}: AuthorAvatarProps) {
    // If author has a custom avatar URL, use it
    if (avatarUrl) {
        return (
            <div
                className="rounded-circle overflow-hidden"
                style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    position: "relative",
                    flexShrink: 0,
                }}
            >
                <Image
                    className="img-cover"
                    src={avatarUrl}
                    alt={name}
                    width={size}
                    height={size}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                    }}
                    onError={(e) => {
                        // If image fails to load, hide it so initials show
                        (e.target as HTMLImageElement).style.display = "none";
                    }}
                />
            </div>
        );
    }

    // Otherwise, show initials on dark gray background
    const initials = getInitials(name);
    return (
        <div
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: "#4A4A4A",
                color: "white",
                fontSize: `${size * 0.35}px`,
                fontWeight: 600,
                flexShrink: 0,
            }}
        >
            {initials}
        </div>
    );
}
