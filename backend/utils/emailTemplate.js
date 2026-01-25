const customerTemplate = (order) => `
  <h2>Thank you for your order ✨</h2>
  <p>Your order has been successfully placed.</p>

  <h3>Order Details</h3>
  <ul>
    ${order.items
      .map(
        (item) => `<li>${item.name} (${item.quantity}) – ₹${item.price}</li>`,
      )
      .join("")}
  </ul>

  <p><strong>Total:</strong> ₹${order.amount}</p>

  <p>We’ll notify you once your candles are shipped 🕯️</p>
`;

const adminTemplate = (order) => `
  <h2>New Order Received 🔔</h2>

  <h3>Customer</h3>
  <p>
    ${order.customer.fullName}<br/>
    ${order.customer.email}<br/>
    ${order.customer.phone}
  </p>

  <h3>Items</h3>
  <ul>
    ${order.items
      .map(
        (item) =>
          `<li>
            ${item.name}<br/>
            Quantity: ${item.quantity}<br/>
            Extras: ₹${item.customizationsTotal || 0}
          </li>`,
      )
      .join("")}
  </ul>
<h3>Customizations</h3>
<ul>
  ${order.items
    .map(
      (item) => `
        <li>
          <strong>${item.name}</strong><br/>

          ${
            item.customizations && item.customizations.length > 0
              ? `
                <ul>
                  ${item.customizations
                    .map(
                      (c) => `
                        <li>
                          ${c.name}<br/>
                          Price: ₹${c.price}
                        </li>
                      `,
                    )
                    .join("")}
                </ul>
              `
              : `<em>No customizations</em>`
          }
        </li>
      `,
    )
    .join("")}
</ul>

  <p><strong>Total:</strong> ₹${order.amount}</p>
`;

module.exports = { customerTemplate, adminTemplate };
