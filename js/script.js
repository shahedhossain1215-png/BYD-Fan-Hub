/* script.js
   Written by Shahed Hossain for the Informatics & Computing assignment.
   This file is only loaded on index.html, so both features below
   only ever appear on the home page.
*/

/* ---------- a) Welcome message, built with JS ---------- */
// Shows a time-of-day-aware greeting in the banner at the top of the page.
function showWelcomeMessage() {
	var now = new Date();
	var hour = now.getHours();
	var timeGreeting;

	if (hour < 12) {
		timeGreeting = "Good morning";
	} else if (hour < 18) {
		timeGreeting = "Good afternoon";
	} else {
		timeGreeting = "Good evening";
	}

	var banner = document.getElementById("welcome-banner");
	if (banner) {
		banner.textContent = timeGreeting + "! Welcome to my BYD fan page.";
	}
}

// Run once the page has loaded
window.onload = function () {
	showWelcomeMessage();
};

/* ---------- c) Custom interactive function: BYD Model Matcher ---------- */
// Takes two pieces of user input (priority + body style) and suggests a
// real BYD model, with a one-line reason. Written from scratch for this
// assignment - not part of the original template.
function matchModel() {
	var priority = document.getElementById("priority").value;
	var bodyStyle = document.getElementById("body").value;

	// Small lookup table of model suggestions per (priority, body style)
	var suggestions = {
		"budget-sedan":  ["BYD Seagull-based sedan trims", "the most affordable way into a BYD sedan"],
		"budget-suv":    ["BYD Atto 3", "a well-priced compact SUV with strong resale value"],
		"budget-hatch":  ["BYD Dolphin", "one of BYD's cheapest and most efficient city cars"],
		"range-sedan":   ["BYD Seal", "long range thanks to the e-Platform 3.0 and Blade Battery"],
		"range-suv":     ["BYD Sealion 06 EV", "a newer SUV built for longer daily range"],
		"range-hatch":   ["BYD Dolphin (long range trim)", "solid range for a small hatchback"],
		"family-sedan":  ["BYD Seal 06 DM-i", "extra interior space plus hybrid flexibility"],
		"family-suv":    ["BYD Atto 3", "the roomiest boot and back seat in this line-up"],
		"family-hatch":  ["BYD Dolphin", "still practical, though an SUV may suit a bigger family better"],
		"city-sedan":    ["BYD Seal 06 EV", "compact enough for the city, still comfortable"],
		"city-suv":      ["BYD Atto 3", "easy visibility, but a hatchback parks even easier"],
		"city-hatch":    ["BYD Dolphin", "BYD's best pick for tight city parking"]
	};

	var key = priority + "-" + bodyStyle;
	var pick = suggestions[key] || ["BYD Seal", "a solid all-rounder in BYD's line-up"];

	var resultBox = document.getElementById("matcher-result");
	resultBox.innerHTML = "<strong>Our pick: " + pick[0] + "</strong><br>" + pick[1] + ".";
	resultBox.style.display = "block";
}
