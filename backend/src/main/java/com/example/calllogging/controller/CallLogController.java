package com.example.calllogging.controller;

import com.example.calllogging.dto.CallLogRequest;
import com.example.calllogging.model.CallLog;
import com.example.calllogging.service.CallLogService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/calls")
public class CallLogController {

    private final CallLogService service;

    public CallLogController(CallLogService service) {
        this.service = service;
    }

    @GetMapping
    public List<CallLog> getAllCalls() {
        return service.getAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CallLog createCall(@Valid @RequestBody CallLogRequest request) {
        return service.create(request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCall(@PathVariable Long id) {
        service.delete(id);
    }
}
