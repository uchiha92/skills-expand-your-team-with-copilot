// Social sharing buttons shown on each activity card.

// Link that opens this website and shows the chosen activity
function getActivityLink(activityName) {
  const pageAddress = window.location.origin + window.location.pathname;
  return `${pageAddress}?activity=${encodeURIComponent(activityName)}`;
}

function createShareLink(label, address) {
  const link = document.createElement("a");
  link.className = "share-button";
  link.textContent = label;
  link.href = address;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function createCopyButton(activityLink) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "share-button";
  button.textContent = "Copy link";

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(activityLink);
      button.textContent = "Copied!";
      setTimeout(() => {
        button.textContent = "Copy link";
      }, 2000);
    } catch (error) {
      // Some browsers block copying, so show the link to copy by hand
      window.prompt("Copy this link:", activityLink);
    }
  });

  return button;
}

// Build the row of share buttons for one activity
function createShareButtons(activityName, schedule) {
  const activityLink = getActivityLink(activityName);
  const message = `Check out ${activityName} at Mergington High School! ${schedule}`;

  const link = encodeURIComponent(activityLink);
  const text = encodeURIComponent(message);
  const subject = encodeURIComponent(`Join me at ${activityName}`);
  const body = encodeURIComponent(`${message}\n\n${activityLink}`);

  const container = document.createElement("div");
  container.className = "share-buttons";

  const title = document.createElement("span");
  title.className = "share-title";
  title.textContent = "Share:";

  container.append(
    title,
    createShareLink(
      "Facebook",
      `https://www.facebook.com/sharer/sharer.php?u=${link}`
    ),
    createShareLink(
      "X",
      `https://twitter.com/intent/tweet?text=${text}&url=${link}`
    ),
    createShareLink("WhatsApp", `https://wa.me/?text=${body}`),
    createShareLink("Email", `mailto:?subject=${subject}&body=${body}`),
    createCopyButton(activityLink)
  );

  return container;
}
