const customerTemplate = (order, pointsData) => `
  <h2>Thank you for your order ✨</h2>
  <p>Your order has been successfully placed.</p>

  <h3>Order Details</h3>
  <ul>
    ${order.items
    .map(
      (item) => `<li>${item.name} (${item.quantity}) – ₹${item.price}</li>`,
    )
    .join("")}
  <p><strong>Total:</strong> ₹${order.amount}</p>
  <p><strong>Payment ID:</strong> ${order.razorpayPaymentId}</p>

  ${pointsData ? `
    <div style="background-color: #f9f5e8; border-left: 4px solid #c9a24d; padding: 15px; margin: 20px 0;">
      <h3 style="color: #c9a24d; margin-top: 0;">🎁 Reward Points</h3>
      <p style="margin: 5px 0;"><strong>Points earned from this purchase:</strong> +${pointsData.pointsEarned} points</p>
      <p style="margin: 5px 0;"><strong>Your total points:</strong> ${pointsData.totalPoints} points</p>
      <p style="font-size: 12px; color: #666; margin-top: 10px;">Keep earning points with every purchase and redeem them for exciting rewards!</p>
    </div>
  ` : ''}

  <p>We'll notify you once your candles are shipped 🕯️</p>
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

          ${item.customizations && item.customizations.length > 0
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
  <p><strong>Payment ID:</strong> ${order.razorpayPaymentId}</p>
`;

module.exports = { customerTemplate, adminTemplate };
