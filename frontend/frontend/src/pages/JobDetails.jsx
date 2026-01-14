import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  const [bidMessage, setBidMessage] = useState("");
  const [bidPrice, setBidPrice] = useState("");
  const [bids, setBids] = useState([]);

  const getStatusColor = (status) => {
    if (status === "accepted" || status === "hired") return "green";
    if (status === "rejected") return "red";
    return "orange"; // pending
  };

  const fetchJob = async () => {
    try {
      const res = await api.get(`/jobs/${id}`);
      setJob(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching job:", error);
      setLoading(false);
    }
  };

  const fetchBids = async () => {
    try {
      const res = await api.get(`/bids/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        }
      });
      setBids(res.data.bids);
    } catch (error) {
      console.error("Error fetching bids:", error);
    }
  };

  useEffect(() => {
    fetchJob();
    fetchBids();
  }, [id]);

  const submitBid = async () => {
    try {
      await api.post(
        "/bids/submit",
        {
          gigId: job._id,
          message: bidMessage,
          price: bidPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          }
        }
      );

      alert("Bid submitted successfully!");

      setBidMessage("");
      setBidPrice("");
      fetchBids();
    } catch (error) {
      alert("Failed to submit bid");
    }
  };

  const hireBid = async (bidId) => {
    try {
      await api.patch(`/bids/hire/${bidId}`, {}, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });

      alert("Freelancer hired successfully!");

      fetchJob();  
      fetchBids();
    } catch (error) {
      alert("Failed to hire freelancer");
    }
  };

  // REJECT BID
  const rejectBid = async (bidId) => {
    try {
      await api.put(`/bids/reject/${bidId}`, {}, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });

      alert("Bid rejected");
      fetchBids();
    } catch (error) {
      alert("Failed to reject bid");
    }
  };


  if (loading) return <h2>Loading...</h2>;
  if (!job) return <h2>Job Not Found!</h2>;

  return (
    <div style={{ width: "700px", margin: "40px auto" }}>
      <h2>{job.title}</h2>
      <p>{job.description}</p>
      <p><b>Budget:</b> ₹{job.budget}</p>
      <p><b>Posted By:</b> {job.createdBy?.name}</p>

      {/* JOB ALREADY ASSIGNED */}
      {job.status === "assigned" && (
        <p style={{
          marginTop: "20px",
          padding: "15px",
          background: "#fff3cd",
          borderRadius: "8px",
          border: "1px solid #ffeeba",
          fontWeight: "bold",
          color: "#856404"
        }}>
          This job is already assigned. No more bids allowed.
        </p>
      )}

      {/* only show when job is not assigned */}
      {job.status !== "assigned" && (
        <>
          <h3 style={{ marginTop: "40px" }}>Submit a Bid</h3>

          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              background: "#f9f9f9",
            }}
          >
            <textarea
              placeholder="Write your proposal..."
              value={bidMessage}
              onChange={(e) => setBidMessage(e.target.value)}
              style={{
                width: "100%",
                height: "100px",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                marginBottom: "10px",
              }}
            ></textarea>

            <input
              type="number"
              placeholder="Your Bid Price (₹)"
              value={bidPrice}
              onChange={(e) => setBidPrice(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                marginBottom: "10px",
              }}
            />

            <button
              onClick={submitBid}
              style={{
                padding: "10px 15px",
                background: "blue",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                width: "100%",
                cursor: "pointer",
              }}
            >
              Submit Bid
            </button>
          </div>
        </>
      )}


      {/* BIDS LIST */}
      <h3 style={{ marginTop: "40px" }}>All Bids</h3>

      {bids.length === 0 ? (
        <p>No bids yet.</p>
      ) : (
        bids.map((bid) => (
          <div key={bid._id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "10px"
            }}
          >
            <p><b>Bidder:</b> {bid.userId?.name}</p>
            <p><b>Message:</b> {bid.message}</p>
            <p><b>Price:</b> ₹{bid.price}</p>

            <p>
              <b>Status: </b>
              <span
                style={{
                  color: getStatusColor(bid.status),
                  fontWeight: "bold",
                }}
              >
                {bid.status || "pending"}
              </span>
            </p>

            {/* BUTTONS only when pending + job not assigned */}
            {bid.status === "pending" && job.status !== "assigned" && (
              <>
                <button
                  onClick={() => hireBid(bid._id)}
                  style={{
                    background: "green",
                    color: "white",
                    marginRight: "10px",
                    padding: "5px 10px",
                    borderRadius: "5px"
                  }}
                >
                  Hire
                </button>

                <button
                  onClick={() => rejectBid(bid._id)}
                  style={{
                    background: "red",
                    color: "white",
                    padding: "5px 10px",
                    borderRadius: "5px"
                  }}
                >
                  Reject
                </button>
              </>
            )}
          </div>
        ))
      )}

    </div>
  );
}