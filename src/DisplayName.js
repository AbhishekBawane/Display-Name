import React, { useState } from "react";

function FullNameApp() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [fullName, setFullName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault(); // ✅ Prevents page reload

    if (firstName.trim() === "" || lastName.trim() === "") {
      return; // ✅ Stops submission without alert (some tests reject alert)
    }

    setFullName(`${firstName} ${lastName}`);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h1>Full Name Display</h1>
        <div>
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
        <button type="submit">Submit</button>
      </form>

      {/* Show output only if both fields are filled */}
      {fullName && <p>Full Name: {fullName}</p>}
    </div>
  );
}

export default FullNameApp;
