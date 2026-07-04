package com.youtubeai.backend.dashboard.service;

import com.youtubeai.backend.bookmark.repository.BookmarkRepository;
import com.youtubeai.backend.dashboard.dto.DashboardResponse;
import com.youtubeai.backend.dashboard.dto.LearningProgressResponse;
import com.youtubeai.backend.dashboard.dto.LearningProgressUpdateRequest;
import com.youtubeai.backend.dashboard.dto.QuizStatisticsResponse;
import com.youtubeai.backend.dashboard.dto.RecentActivityResponse;
import com.youtubeai.backend.dashboard.entity.LearningProgress;
import com.youtubeai.backend.dashboard.repository.LearningProgressRepository;
import com.youtubeai.backend.exception.ResourceNotFoundException;
import com.youtubeai.backend.notes.repository.NoteRepository;
import com.youtubeai.backend.quiz.repository.AttemptRepository;
import com.youtubeai.backend.quiz.repository.QuizRepository;
import com.youtubeai.backend.summary.repository.SummaryRepository;
import com.youtubeai.backend.transcript.repository.TranscriptRepository;
import com.youtubeai.backend.translation.repository.TranslationRepository;
import com.youtubeai.backend.user.repository.UserRepository;
import com.youtubeai.backend.video.entity.Video;
import com.youtubeai.backend.video.repository.VideoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final VideoRepository videoRepository;
    private final UserRepository userRepository;
    private final TranscriptRepository transcriptRepository;
    private final SummaryRepository summaryRepository;
    private final TranslationRepository translationRepository;
    private final QuizRepository quizRepository;
    private final AttemptRepository attemptRepository;
    private final NoteRepository noteRepository;
    private final BookmarkRepository bookmarkRepository;
    private final LearningProgressRepository learningProgressRepository;

    @Override
    @Transactional(readOnly = true)
    public DashboardResponse getDashboard(UUID userId) {
        long totalVideos = videoRepository.countByUserId(userId);
        long watchedVideos = learningProgressRepository.countByUserIdAndWatchedTrue(userId);
        long completedVideos = learningProgressRepository.countByUserIdAndCompletedTrue(userId);
        long totalTranscripts = transcriptRepository.countByVideoUserId(userId);
        long totalSummaries = summaryRepository.countByTranscriptVideoUserId(userId);
        long totalTranslations = translationRepository.countByTranscriptVideoUserId(userId);
        long totalQuizzes = quizRepository.countByTranscriptVideoUserId(userId);
        long totalAttempts = attemptRepository.countByUserId(userId);
        long notesCreated = noteRepository.countByUserId(userId);
        long bookmarkCount = bookmarkRepository.countByUserId(userId);
        long weeklyEvents = learningProgressRepository.countByUserIdAndUpdatedAtAfter(
                userId,
                Instant.now().minus(7, ChronoUnit.DAYS)
        );

        QuizStatisticsResponse quizStatistics = new QuizStatisticsResponse(
                totalQuizzes,
                totalAttempts,
                attemptRepository.averagePercentageByUserId(userId)
        );

        LearningProgressResponse learningProgress = new LearningProgressResponse(
                totalVideos,
                watchedVideos,
                completedVideos,
                totalTranscripts,
                totalSummaries,
                totalTranslations,
                notesCreated,
                bookmarkCount,
                weeklyEvents,
                calculateCompletionPercentage(totalVideos, completedVideos, totalTranscripts, totalSummaries, totalTranslations)
        );

        List<RecentActivityResponse> recentActivity = videoRepository
                .findByUserId(userId, PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "createdAt")))
                .stream()
                .map(video -> new RecentActivityResponse("VIDEO_SAVED", video.getId(), video.getTitle(), video.getCreatedAt()))
                .toList();

        return new DashboardResponse(
                totalVideos,
                totalTranscripts,
                totalSummaries,
                totalTranslations,
                quizStatistics,
                learningProgress,
                recentActivity
        );
    }

    @Override
    @Transactional
    public DashboardResponse updateProgress(UUID userId, LearningProgressUpdateRequest request) {
        var user = userRepository.findById(userId).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Video video = videoRepository.findByIdAndUserId(request.videoId(), userId)
                .orElseThrow(() -> new ResourceNotFoundException("Video not found"));

        LearningProgress progress = learningProgressRepository.findByUserIdAndVideoId(userId, request.videoId())
                .orElseGet(() -> LearningProgress.builder().user(user).video(video).build());
        progress.setWatched(request.watched());
        progress.setCompleted(request.completed());
        learningProgressRepository.save(progress);
        return getDashboard(userId);
    }

    private double calculateCompletionPercentage(long videos, long completedVideos, long transcripts, long summaries, long translations) {
        if (videos == 0) {
            return 0D;
        }
        double completion = Math.min(100D, (completedVideos * 100D) / videos);
        double transcriptProgress = Math.min(100D, (transcripts * 100D) / videos);
        double summaryProgress = Math.min(100D, (summaries * 100D) / videos);
        double translationProgress = Math.min(100D, (translations * 100D) / videos);
        return (completion + transcriptProgress + summaryProgress + translationProgress) / 4D;
    }
}
