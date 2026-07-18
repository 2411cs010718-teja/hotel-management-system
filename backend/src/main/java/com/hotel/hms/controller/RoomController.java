package com.hotel.hms.controller;

import com.hotel.hms.dto.AmenityDTO;
import com.hotel.hms.dto.RoomDTO;
import com.hotel.hms.dto.RoomTypeDTO;
import com.hotel.hms.service.RoomService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000","http://localhost:5173"}, maxAge = 3600)
public class RoomController {

    @Autowired
    private RoomService roomService;

    @Value("${hms.upload.dir}")
    private String uploadDir;

    // PUBLIC ENDPOINTS
    @GetMapping("/public/rooms")
    public ResponseEntity<List<RoomDTO>> getAllRooms() {
        return ResponseEntity.ok(roomService.getAllRooms());
    }

    @GetMapping("/public/rooms/{id}")
    public ResponseEntity<RoomDTO> getRoomById(@PathVariable Long id) {
        return ResponseEntity.ok(roomService.getRoomById(id));
    }

    @GetMapping("/public/rooms/available")
    public ResponseEntity<List<RoomDTO>> getAvailableRooms(
            @RequestParam("checkIn") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkIn,
            @RequestParam("checkOut") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOut,
            @RequestParam(value = "typeId", required = false) Long typeId) {
        return ResponseEntity.ok(roomService.getAvailableRooms(checkIn, checkOut, typeId));
    }

    @GetMapping("/public/rooms/types")
    public ResponseEntity<List<RoomTypeDTO>> getAllRoomTypes() {
        return ResponseEntity.ok(roomService.getAllRoomTypes());
    }

    @GetMapping("/public/rooms/amenities")
    public ResponseEntity<List<AmenityDTO>> getAllAmenities() {
        return ResponseEntity.ok(roomService.getAllAmenities());
    }

    @GetMapping("/public/rooms/{id}/gallery")
    public ResponseEntity<?> getRoomGallery(@PathVariable Long id) {
        return ResponseEntity.ok(roomService.getRoomGallery(id));
    }

    // ADMIN ROOM ENDPOINTS
    @PostMapping("/admin/rooms")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RoomDTO> createRoom(@Valid @RequestBody RoomDTO roomDTO) {
        return ResponseEntity.ok(roomService.createRoom(roomDTO));
    }

    @PutMapping("/admin/rooms/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RoomDTO> updateRoom(@PathVariable Long id, @Valid @RequestBody RoomDTO roomDTO) {
        return ResponseEntity.ok(roomService.updateRoom(id, roomDTO));
    }

    @DeleteMapping("/admin/rooms/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteRoom(@PathVariable Long id) {
        roomService.deleteRoom(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Room deleted successfully");
        return ResponseEntity.ok(response);
    }

    // ADMIN ROOM TYPE ENDPOINTS
    @PostMapping("/admin/rooms/types")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RoomTypeDTO> createRoomType(@Valid @RequestBody RoomTypeDTO roomTypeDTO) {
        return ResponseEntity.ok(roomService.createRoomType(roomTypeDTO));
    }

    // FILE UPLOAD FOR ROOM IMAGES
    @PostMapping("/admin/rooms/{id}/upload-image")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> uploadRoomImage(@PathVariable Long id,
                                             @RequestParam("file") MultipartFile file,
                                             @RequestParam(value = "description", defaultValue = "") String description) {
        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body("File is empty");
            }

            File dir = new File(uploadDir);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            String filename = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get(uploadDir, filename);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // Access URL for frontend: http://localhost:8080/api/uploads/{filename}
            String imageUrl = "http://localhost:8080/api/uploads/" + filename;
            roomService.addRoomImage(id, imageUrl, description);

            Map<String, String> response = new HashMap<>();
            response.put("imageUrl", imageUrl);
            response.put("message", "Image uploaded successfully");
            return ResponseEntity.ok(response);

        } catch (IOException e) {
            return ResponseEntity.internalServerError().body("Error uploading file: " + e.getMessage());
        }
    }
}

