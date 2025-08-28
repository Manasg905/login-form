import "./Account.css";

function AccountSettings() {
  return (
    <div className="account-container">
      <h2>Account Settings</h2>
      <div className="profile">
        <img src="https://cdn.pixabay.com/photo/2024/10/20/08/29/portrait-9134409_1280.png" alt="profile" />
        <div>
          <h3>Marry Doe</h3>
          <p>Marry@gmail.com</p>
        </div>
      </div>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonumy
        eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.
      </p>
    </div>
  );
}

export default AccountSettings;
