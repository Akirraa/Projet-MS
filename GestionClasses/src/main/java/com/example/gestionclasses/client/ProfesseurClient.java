package com.example.gestionclasses.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;
import java.util.Map;

@FeignClient(name = "gateway", url = "http://gateway:9090/gestionprof", contextId = "profClient")
public interface ProfesseurClient {

    @GetMapping("/professeurs/{id}")
    Map<String, Object> getProfesseurById(@PathVariable("id") Long id);

    @GetMapping("/professeurs")
    List<Map<String, Object>> getAllProfesseurs();
}
