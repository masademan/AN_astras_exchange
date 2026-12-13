function formatDateTime(createdAt) {
    const date = new Date(createdAt);

    const formattedDateTime = date.toLocaleString(
        "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
        }
    );

    return formattedDateTime;
}

export default formatDateTime;