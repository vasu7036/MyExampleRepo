const Registration = () => {
  return (
    <>
      <h2>Registration Form</h2>

      <form>
        <label>Full Name:</label><br/>
        <input type="text" name="name" /><br/><br/>

        <label>Email:</label><br/>
        <input type="email" name="email" /><br/><br/>

        <label>Password:</label><br/>
        <input type="password" name="password" /><br/><br/>

        <label>Confirm Password:</label><br/>
        <input type="password" name="confirm" /><br/><br/>

        <input type="submit" value="Register" />
      </form>
    </>
  );
}

export default Registration;
