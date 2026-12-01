// Radar is permanently deactivated
module.exports = (req, res) => {
  return res.status(200).json({
    ok: true,
    active: false,
    message: "Radar is permanently deactivated.",
    new_leads_alerted: 0,
    timestamp: new Date().toISOString()
  });
};
