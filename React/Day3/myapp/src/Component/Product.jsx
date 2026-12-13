const Product = ({ name, icon, price, discount }) => {
    const discountedPrice = Math.round(price * (1 - discount / 100))

    return (
        <article className="fruit-card">
            <span className="discount-badge">{discount}% OFF</span>
            <div className="fruit-icon" aria-hidden="true">{icon}</div>
            <h2>{name}</h2>
            <div className="fruit-prices">
                <span className="current-price">₹{discountedPrice}</span>
                <span className="original-price">₹{price}</span>
            </div>
            <button className="buy-button" type="button" aria-label={`Buy ${name}`}>
                Buy Now
            </button>
        </article>
    )
}
export default Product