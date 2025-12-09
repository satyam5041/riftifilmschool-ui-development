import React from "react";
import "./RegisterForm.css";

const RegisterForm = () => {
  return (
    <div className="register-form-container">
      <h2>Register Now</h2>

      <form>
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <input type="text" placeholder="Phone Number" />
        <input type="text" placeholder="Location" />

        <select>
          <option>Select course</option>
          <option>Cinematography</option>
          <option>Photography</option>
          <option>Acting</option>
          <option>Editing</option>
        </select>

        <button className="register-form-btn" type="submit">Submit</button>
      </form>
    </div>
  );
};

export default RegisterForm;
