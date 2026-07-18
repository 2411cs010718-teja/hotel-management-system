import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { FaPlus, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa';
import './Dashboard.css';

const AdminRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRoom, setEditingRoom] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    roomNumber: '', roomTypeId: '', status: 'AVAILABLE',
    description: '', discountPercent: 0, floor: 1, amenityIds: []
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [roomsRes, typesRes, amenitiesRes] = await Promise.all([
        api.get('/public/rooms'),
        api.get('/public/rooms/types'),
        api.get('/public/rooms/amenities')
      ]);
      setRooms(roomsRes.data);
      setRoomTypes(typesRes.data);
      setAmenities(amenitiesRes.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckboxChange = (amenityId) => {
    setForm(prev => {
      const exists = prev.amenityIds.includes(amenityId);
      if (exists) {
        return { ...prev, amenityIds: prev.amenityIds.filter(id => id !== amenityId) };
      } else {
        return { ...prev, amenityIds: [...prev.amenityIds, amenityId] };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    // Map DTO expectations: backend expects a List of AmenityDTO objects or matching schema
    const selectedAmenities = amenities
      .filter(a => form.amenityIds.includes(a.id))
      .map(a => ({ id: a.id, name: a.name, iconName: a.iconName }));

    const selectedType = roomTypes.find(t => t.id === parseInt(form.roomTypeId));

    const payload = {
      roomNumber: form.roomNumber,
      roomType: selectedType,
      status: form.status,
      description: form.description,
      discountPercent: parseFloat(form.discountPercent),
      floor: parseInt(form.floor),
      amenities: selectedAmenities
    };

    try {
      if (editingRoom) {
        await api.put(`/admin/rooms/${editingRoom.id}`, payload);
        setSuccess('Room updated successfully');
      } else {
        await api.post('/admin/rooms', payload);
        setSuccess('Room created successfully');
      }
      setShowForm(false);
      setEditingRoom(null);
      setForm({ roomNumber: '', roomTypeId: '', status: 'AVAILABLE', description: '', discountPercent: 0, floor: 1, amenityIds: [] });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Action failed');
    }
  };

  const handleEdit = (room) => {
    setEditingRoom(room);
    setForm({
      roomNumber: room.roomNumber,
      roomTypeId: room.roomType?.id?.toString() || '',
      status: room.status,
      description: room.description || '',
      discountPercent: room.discountPercent || 0,
      floor: room.floor || 1,
      amenityIds: room.amenities?.map(a => a.id) || []
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this room?')) return;
    try {
      await api.delete(`/admin/rooms/${id}`);
      setSuccess('Room deleted successfully');
      fetchData();
    } catch (err) {
      setError('Failed to delete room');
    }
  };

  return (
    <div className="admin-dashboard-layout">
      <Sidebar />
      <main className="admin-dashboard-main">
        <div className="admin-page-header">
          <div>
            <h1>Manage Rooms</h1>
            <p>Create, update, and delete hotel rooms</p>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => {
            setEditingRoom(null);
            setForm({ roomNumber: '', roomTypeId: '', status: 'AVAILABLE', description: '', discountPercent: 0, floor: 1, amenityIds: [] });
            setShowForm(!showForm);
          }}>
            {showForm ? <><FaTimes /> Close Form</> : <><FaPlus /> Add Room</>}
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {showForm && (
          <div className="data-table-section" style={{ padding: '24px', marginBottom: '30px' }}>
            <h2>{editingRoom ? 'Edit Room' : 'Add New Room'}</h2>
            <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
              <div className="form-row-two">
                <div className="form-group">
                  <label className="form-label">Room Number</label>
                  <input type="text" className="form-control" value={form.roomNumber} onChange={e => setForm({...form, roomNumber: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Room Type</label>
                  <select className="form-control" value={form.roomTypeId} onChange={e => setForm({...form, roomTypeId: e.target.value})} required>
                    <option value="">Select Type</option>
                    {roomTypes.map(t => <option key={t.id} value={t.id}>{t.name} (${t.basePrice}/night)</option>)}
                  </select>
                </div>
              </div>

              <div className="form-row-two">
                <div className="form-group">
                  <label className="form-label">Floor</label>
                  <input type="number" className="form-control" value={form.floor} onChange={e => setForm({...form, floor: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Discount (%)</label>
                  <input type="number" className="form-control" value={form.discountPercent} onChange={e => setForm({...form, discountPercent: e.target.value})} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-control" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                  <option value="AVAILABLE">Available</option>
                  <option value="BOOKED">Booked</option>
                  <option value="MAINTENANCE">Maintenance</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-control" rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ marginBottom: '12px' }}>Amenities</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px' }}>
                  {amenities.map(a => (
                    <label key={a.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                      <input type="checkbox" checked={form.amenityIds.includes(a.id)} onChange={() => handleCheckboxChange(a.id)} />
                      <span>{a.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '20px' }}>
                <FaCheck style={{ marginRight: '8px' }} /> {editingRoom ? 'Update Room' : 'Create Room'}
              </button>
            </form>
          </div>
        )}

        {loading ? (
          <div className="dash-loading"><div className="spinner"></div></div>
        ) : (
          <div className="data-table-section">
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Room #</th>
                    <th>Type</th>
                    <th>Price / Night</th>
                    <th>Floor</th>
                    <th>Discount</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map(room => (
                    <tr key={room.id}>
                      <td><strong>{room.roomNumber}</strong></td>
                      <td>{room.roomType?.name}</td>
                      <td>${room.roomType?.basePrice?.toFixed(0)}</td>
                      <td>Floor {room.floor}</td>
                      <td>{room.discountPercent}%</td>
                      <td>
                        <span className={`status-tag status-${room.status.toLowerCase()}`}>{room.status}</span>
                      </td>
                      <td>
                        <button className="btn-action btn-review" onClick={() => handleEdit(room)} style={{ marginRight: '8px' }}><FaEdit /> Edit</button>
                        <button className="btn-action btn-cancel" onClick={() => handleDelete(room.id)}><FaTrash /> Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminRooms;
