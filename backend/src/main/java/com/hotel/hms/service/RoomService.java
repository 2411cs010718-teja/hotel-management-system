package com.hotel.hms.service;

import com.hotel.hms.dto.AmenityDTO;
import com.hotel.hms.dto.RoomDTO;
import com.hotel.hms.dto.RoomTypeDTO;
import com.hotel.hms.exception.ResourceNotFoundException;
import com.hotel.hms.model.Amenity;
import com.hotel.hms.model.Gallery;
import com.hotel.hms.model.Room;
import com.hotel.hms.model.RoomType;
import com.hotel.hms.repository.AmenityRepository;
import com.hotel.hms.repository.GalleryRepository;
import com.hotel.hms.repository.RoomRepository;
import com.hotel.hms.repository.RoomTypeRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class RoomService {

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private RoomTypeRepository roomTypeRepository;

    @Autowired
    private AmenityRepository amenityRepository;

    @Autowired
    private GalleryRepository galleryRepository;

    @Autowired
    private ModelMapper modelMapper;

    public List<RoomDTO> getAllRooms() {
        return roomRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public RoomDTO getRoomById(Long id) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with ID: " + id));
        return convertToDTO(room);
    }

    @Transactional
    public RoomDTO createRoom(RoomDTO roomDTO) {
        Room room = convertToEntity(roomDTO);
        Room savedRoom = roomRepository.save(room);
        return convertToDTO(savedRoom);
    }

    @Transactional
    public RoomDTO updateRoom(Long id, RoomDTO roomDTO) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with ID: " + id));

        RoomType roomType = roomTypeRepository.findById(roomDTO.getRoomType().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Room type not found"));

        room.setRoomNumber(roomDTO.getRoomNumber());
        room.setRoomType(roomType);
        room.setStatus(roomDTO.getStatus());
        room.setDescription(roomDTO.getDescription());
        room.setDiscountPercent(roomDTO.getDiscountPercent());
        room.setFloor(roomDTO.getFloor());

        if (roomDTO.getAmenities() != null) {
            Set<Amenity> amenities = new HashSet<>();
            for (AmenityDTO amenityDTO : roomDTO.getAmenities()) {
                Amenity amenity = amenityRepository.findById(amenityDTO.getId())
                        .orElseThrow(() -> new ResourceNotFoundException("Amenity not found"));
                amenities.add(amenity);
            }
            room.setAmenities(amenities);
        }

        Room updatedRoom = roomRepository.save(room);
        return convertToDTO(updatedRoom);
    }

    @Transactional
    public void deleteRoom(Long id) {
        if (!roomRepository.existsById(id)) {
            throw new ResourceNotFoundException("Room not found with ID: " + id);
        }
        roomRepository.deleteById(id);
    }

    public List<RoomTypeDTO> getAllRoomTypes() {
        return roomTypeRepository.findAll().stream()
                .map(rt -> modelMapper.map(rt, RoomTypeDTO.class))
                .collect(Collectors.toList());
    }

    @Transactional
    public RoomTypeDTO createRoomType(RoomTypeDTO roomTypeDTO) {
        RoomType roomType = modelMapper.map(roomTypeDTO, RoomType.class);
        RoomType savedRoomType = roomTypeRepository.save(roomType);
        return modelMapper.map(savedRoomType, RoomTypeDTO.class);
    }

    public List<AmenityDTO> getAllAmenities() {
        return amenityRepository.findAll().stream()
                .map(a -> modelMapper.map(a, AmenityDTO.class))
                .collect(Collectors.toList());
    }

    public List<RoomDTO> getAvailableRooms(LocalDate checkIn, LocalDate checkOut, Long typeId) {
        List<Room> rooms;
        if (typeId != null && typeId > 0) {
            rooms = roomRepository.findAvailableRoomsByType(checkIn, checkOut, typeId);
        } else {
            rooms = roomRepository.findAvailableRooms(checkIn, checkOut);
        }
        return rooms.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    @Transactional
    public void addRoomImage(Long roomId, String imageUrl, String description) {
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found"));

        Gallery galleryItem = Gallery.builder()
                .room(room)
                .imageUrl(imageUrl)
                .description(description)
                .build();

        galleryRepository.save(galleryItem);
    }

    public List<Gallery> getRoomGallery(Long roomId) {
        return galleryRepository.findByRoomId(roomId);
    }

    // Helper mappings
    private RoomDTO convertToDTO(Room room) {
        RoomDTO dto = modelMapper.map(room, RoomDTO.class);
        dto.setRoomType(modelMapper.map(room.getRoomType(), RoomTypeDTO.class));
        if (room.getAmenities() != null) {
            dto.setAmenities(room.getAmenities().stream()
                    .map(a -> modelMapper.map(a, AmenityDTO.class))
                    .collect(Collectors.toSet()));
        }
        return dto;
    }

    private Room convertToEntity(RoomDTO dto) {
        Room room = modelMapper.map(dto, Room.class);
        RoomType roomType = roomTypeRepository.findById(dto.getRoomType().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Room Type not found"));
        room.setRoomType(roomType);

        if (dto.getAmenities() != null) {
            Set<Amenity> amenities = new HashSet<>();
            for (AmenityDTO amenityDTO : dto.getAmenities()) {
                Amenity amenity = amenityRepository.findById(amenityDTO.getId())
                        .orElseThrow(() -> new ResourceNotFoundException("Amenity not found"));
                amenities.add(amenity);
            }
            room.setAmenities(amenities);
        }
        return room;
    }
}
