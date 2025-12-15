const Contact = (props) => {
    const {img, name, phone, email} = props;
    return (
        <div className="contact">
            <article className="contact-card">
                <img src= {img} alt="cat image" width={550} height={400}/>
                <h3> {name} </h3>
                <div className="info-group">
                    <img src="phone-call.png" alt="phone icon" width={100} />
                    <p>{phone} </p>
                </div>
                <div className="info-group">
                    <img src="email.png" alt="email icon" width={100} />
                    <p>{email} </p>
                </div>
            </article>
        </div>
    )
}

export default Contact;