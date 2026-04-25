package com.example.calllogging.service;

import com.example.calllogging.dto.CallLogRequest;
import com.example.calllogging.model.CallLog;
import com.example.calllogging.repository.CallLogRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CallLogService {

    private final CallLogRepository repository;

    public CallLogService(CallLogRepository repository) {
        this.repository = repository;
    }

    public List<CallLog> getAll() {
        return repository.findAll();
    }

    public CallLog create(CallLogRequest request) {
        CallLog callLog = new CallLog();
        callLog.setCallerName(request.getCallerName());
        callLog.setPhoneNumber(request.getPhoneNumber());
        callLog.setDirection(request.getDirection());
        callLog.setDurationSeconds(request.getDurationSeconds());
        callLog.setStatus(request.getStatus());
        callLog.setNotes(request.getNotes());
        callLog.setCallTime(request.getCallTime());
        return repository.save(callLog);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
