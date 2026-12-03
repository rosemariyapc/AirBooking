
import './MyBookings.css'
import { useEffect, useState } from 'react'

function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [message, setMessage] = useState('Loading bookings...')

  // Payment function
  const handlePayment = async (bookingId) => {
    const paymentMethod = window.prompt(
      'Choose payment method: upi, card, or netbanking'
    )

    if (!paymentMethod) return

    try {
      const token = localStorage.getItem('access')

      const response = await fetch(
        `http://127.0.0.1:8000/api/bookings/${bookingId}/pay/`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            payment_method: paymentMethod.toLowerCase(),
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(data.error || 'Payment failed.')
        return
      }

      alert('Payment successful!')
      window.location.reload()

    } catch (error) {
      alert('Unable to connect to the server.')
    }
  }

  // Cancel booking function
  const handleCancel = async (bookingId) => {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this booking?'
    )

    if (!confirmCancel) return

    try {
      const token = localStorage.getItem('access')

      const response = await fetch(
        `http://127.0.0.1:8000/api/bookings/${bookingId}/cancel/`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(data.error || 'Unable to cancel booking.')
        return
      }

      alert('Booking cancelled successfully!')
      window.location.reload()

    } catch (error) {
      alert('Unable to connect to the server.')
    }
  }

  // Fetch bookings
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('access')

        const response = await fetch(
          'http://127.0.0.1:8000/api/bookings/',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok) {
          setMessage('Unable to load bookings.')
          return
        }

        setBookings(data)

        setMessage(
          data.length === 0
            ? 'You have no bookings yet.'
            : ''
        )

      } catch (error) {
        setMessage('Unable to connect to the server.')
      }
    }

    fetchBookings()
  }, [])

  // My Trips page design
  return (
    <div className="my-trips-page">

      {/* Page Heading */}
      <div className="my-trips-header">
        <div>
          <h2>My Trips</h2>
          <p>Manage your bookings and travel details</p>
        </div>

        <div className="booking-count">
          <span>{bookings.length}</span>
          <small>Total Bookings</small>
        </div>
      </div>

      {/* Messages */}
      {message && (
        <div className="trips-message">
          {message}
        </div>
      )}

      {/* Booking Cards */}
      <div className="bookings-list">

        {bookings.map((booking) => (
          <div className="booking-card" key={booking.id}>

            {/* Card Header */}
            <div className="booking-card-header">
              <div>
                <span className="booking-label">
                  FLIGHT BOOKING
                </span>

                <h3>{booking.flight_details}</h3>
              </div>

              <span
                className={`booking-status ${String(booking.status).toLowerCase()}`}
              >
                {booking.status}
              </span>
            </div>

            {/* PNR Details */}
            <div className="booking-pnr">
              <span>Booking Reference (PNR)</span>
              <strong>{booking.pnr}</strong>
            </div>

            {/* Booking Information */}
            <div className="booking-details-grid">

              <div className="booking-detail">
                <span>Seats Booked</span>
                <strong>{booking.seats_booked}</strong>
              </div>

              <div className="booking-detail">
                <span>Total Price</span>
                <strong>₹{booking.total_price}</strong>
              </div>

              <div className="booking-detail">
                <span>Payment Status</span>

                <strong
                  className={`payment-status ${String(booking.payment_status).toLowerCase()}`}
                >
                  {booking.payment_status}
                </strong>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="booking-card-footer">
              <div className="booking-actions">

                {booking.payment_status === 'pending' &&
                  booking.status !== 'cancelled' && (
                    <button
                      className="pay-now-btn"
                      onClick={() => handlePayment(booking.id)}
                    >
                      Pay Now
                    </button>
                  )}

                {booking.status !== 'cancelled' && (
                  <button
                    className="cancel-booking-btn"
                    onClick={() => handleCancel(booking.id)}
                  >
                    Cancel Booking
                  </button>
                )}

              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default MyBookings
