package com.example.gestionclasses.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.Map;

@FeignClient(name = "gateway", url = "http://gateway:9090/gestionetudiants")
public interface EtudiantClient {

    @GetMapping("/etudiants/{id}")
    Map<String, Object> getEtudiantById(@PathVariable("id") Long id);
}
