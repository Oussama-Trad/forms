package com.qualipro.qhsebackend.model.repository;

import com.qualipro.qhsebackend.model.entity.Audio;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * MongoDB repository for Audio documents.
 */
@Repository
public interface AudioRepository extends MongoRepository<Audio, String> {

    /**
     * Retrieve all audio records uploaded by a specific user.
     *
     * @param userId the ID of the user
     * @return list of audio records
     */
    List<Audio> findByUserId(String userId);

    /**
     * Retrieve audio records by processing status.
     * Useful for querying UPLOADED (pending) or FAILED records.
     *
     * @param status audio status string
     * @return list of matching audio records
     */
    List<Audio> findByStatus(String status);
}
