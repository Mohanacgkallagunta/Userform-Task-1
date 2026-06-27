import { useState } from 'react'

function UserForm() {

    const [formData, setFormData] = useState({
        name: "", email: "", age: "",
    });


    const [submittedData, setSubmittedData] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);


    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmittedData(formData);
        setIsSubmitted(true);
    };

    const handleReset = () => {
        setFormData({
            name: "",
            email: "",
            age: "",
        });

        setSubmittedData(null);
        setIsSubmitted(false);
    };

    return (
        <div>
            <h2>User Form</h2>

            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />
                <br /><br />

                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />
                <br /><br />

                <label htmlFor="age">Age:</label>
                <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                />
                <br /><br />

                <button type="submit">Submit</button>
                <button type="button" onClick={handleReset}>
                    Reset
                </button>
            </form>

            <hr />

            {isSubmitted ? (
                <div>
                    <h3>User Details</h3>
                    <p>Name: {submittedData.name}</p>
                    <p>Email: {submittedData.email}</p>
                    <p>Age: {submittedData.age}</p>
                </div>
            ) : (
                <p>No user data submitted yet</p>
            )}
        </div>
    );
}

export default UserForm;
